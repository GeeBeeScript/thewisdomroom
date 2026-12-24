import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

let client: S3Client | null = null;

const r2 = () => {
  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } = process.env;
  if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY || !process.env.R2_BUCKET) {
    throw new Error("Image storage is not configured");
  }
  client ??= new S3Client({
    region: "auto",
    endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY },
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED",
  });
  return client;
};

const bucket = () => process.env.R2_BUCKET as string;

export const presignPut = (key: string, type: string, size: number) =>
  getSignedUrl(
    r2(),
    new PutObjectCommand({ Bucket: bucket(), Key: key, ContentType: type, ContentLength: size }),
    { expiresIn: 3600, signableHeaders: new Set(["content-type", "content-length"]) },
  );

export const objectsExist = async (keys: string[]) => {
  const results = await Promise.all(
    keys.map((key) =>
      r2()
        .send(new HeadObjectCommand({ Bucket: bucket(), Key: key }))
        .then(() => true)
        .catch(() => false),
    ),
  );
  return results.every(Boolean);
};

const SIGNATURES: Record<string, (b: Buffer) => boolean> = {
  jpg: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  png: (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  webp: (b) => b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP",
  avif: (b) => b.toString("latin1", 4, 8) === "ftyp" && /avi[fs]|mif1|msf1/.test(b.toString("latin1", 8, 32)),
};

export const objectsAreImages = async (keys: string[]) => {
  const results = await Promise.all(
    keys.map(async (key) => {
      try {
        const object = await r2().send(new GetObjectCommand({ Bucket: bucket(), Key: key, Range: "bytes=0-31" }));
        const head = Buffer.from(await object.Body!.transformToByteArray());
        const check = SIGNATURES[key.split(".").pop() ?? ""];
        return !!check && check(head);
      } catch {
        return false;
      }
    }),
  );
  return results.every(Boolean);
};

export const deleteObjects = async (keys: string[]) => {
  if (!keys.length) return;
  try {
    const s3 = r2();
    await Promise.all(
      keys.map((key) =>
        s3
          .send(new DeleteObjectCommand({ Bucket: bucket(), Key: key }))
          .catch((error) => console.log(error)),
      ),
    );
  } catch (error) {
    console.log(error);
  }
};
