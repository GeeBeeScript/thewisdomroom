import { getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const APP_NAME = "token-verifier";

const verifierApp = () =>
  getApps().find((app) => app.name === APP_NAME) ??
  initializeApp(
    {
      projectId:
        process.env.FIREBASE_PROJECT_ID ??
        process.env.NEXT_PUBLIC_FIREBASE_PROJECTID,
    },
    APP_NAME,
  );

export const verifyFirebaseIdToken = (idToken: string) =>
  getAuth(verifierApp()).verifyIdToken(idToken);
