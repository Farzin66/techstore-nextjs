
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import ProductsBanner from "@/components/dashboard/products/ProductsBanner";
import ProductsManagementPanel from "@/components/dashboard/products/ProductsManagementPanel";


const DashboardProductsPage = async () => {
  const session = await getServerSession(authOptions);


  if (!session) {
    redirect("/login");
  }

  if ((session.user as { role?: string }).role !== "admin") {
    redirect("/dashboard/overview");
  }

  return (
    <div className="mb-10 space-y-6">
      <ProductsBanner />
      <ProductsManagementPanel />
    </div>
  );
};

export default DashboardProductsPage;
