import { AdminPanel } from "@/components/admin/AdminPanel";
import { getContainer } from "@/infrastructure/composition/container";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin — Atlas Imobiliária",
  description: "Gerencie os imóveis publicados no site.",
};

export default async function AdminPage() {
  const { checkAuth, listProperties } = getContainer();
  const [authenticated, properties] = await Promise.all([
    checkAuth.execute(),
    listProperties.execute(),
  ]);

  return (
    <AdminPanel
      initialAuthenticated={authenticated}
      initialProperties={properties}
    />
  );
}
