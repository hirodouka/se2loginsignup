import { notFound } from "next/navigation";
import CustomerApplication from "@/screens/signup/CustomerApplication";
import DriverRequirements from "@/screens/signup/DriverRequirements";
import OperatorRequirements from "@/screens/signup/OperatorRequirements";

type SignupRolePageProps = {
  params: Promise<{
    role: string;
  }>;
};

export default async function SignupRolePage({ params }: SignupRolePageProps) {
  const { role } = await params;

  switch (role) {
    case "customer":
      return <CustomerApplication />;
    case "driver":
      return <DriverRequirements />;
    case "operator":
      return <OperatorRequirements />;
    default:
      notFound();
  }
}
