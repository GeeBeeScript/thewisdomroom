import Image from "next/image";
import { cn } from "@/lib/utils";
import { imageUrl } from "@/lib/teaching-images";

interface TeachingCoverProps {
  image?: string | null;
  bannerColour?: string | null;
  alt?: string;
  fallback?: string;
  sizes?: string;
  className?: string;
}

const TeachingCover = ({
  image,
  bannerColour,
  alt = "",
  fallback = "pink",
  sizes = "(max-width: 768px) 100vw, 400px",
  className,
}: TeachingCoverProps) => {
  if (image && process.env.NEXT_PUBLIC_R2_PUBLIC_URL) {
    return (
      <div className={cn("relative overflow-hidden bg-gray-200", className)}>
        <Image src={imageUrl(image)} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
    );
  }
  return <div style={{ backgroundColor: bannerColour || fallback }} className={className} />;
};

export default TeachingCover;
