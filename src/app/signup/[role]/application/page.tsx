import { notFound } from "next/navigation";
import DriverApplication from "@/screens/signup/DriverApplication";
import OperatorApplication from "@/screens/signup/OperatorApplication";

type SignupRoleApplicationPageProps = {
  params: Promise<{
    role: string;
  }>;
};

export default async function SignupRoleApplicationPage({
  params
}: SignupRoleApplicationPageProps) {
  const { role } = await params;

  switch (role) {
    case "driver":
      return <DriverApplication />;
    case "operator":
      return <OperatorApplication />;
    default:
      notFound();
  }
}
