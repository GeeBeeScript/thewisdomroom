import AuthShell from "@/components/AuthShell";
import LoginSection from "./[component]/LoginSection";
import { noindexMetadata } from "@/lib/seo";

export const metadata = noindexMetadata;

const Login = () => {
  return (
    <AuthShell>
      <LoginSection />
    </AuthShell>
  );
};

export default Login;
