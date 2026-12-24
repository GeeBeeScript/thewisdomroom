import AuthShell from "@/components/AuthShell"
import SignupSection from "./[components]/SignupSection"
import { noindexMetadata } from "@/lib/seo";

export const metadata = noindexMetadata;

const Signup = () => {
  return (
    <AuthShell>
      <SignupSection />
    </AuthShell>
  )
}

export default Signup
