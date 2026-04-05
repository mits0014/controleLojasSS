import { Table01DividerLineAnaliysts } from "@/components/application/table/tableDividerLine";
import { cookies } from "next/headers";

export default async function AnalystsPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  const analystsData = await fetch(`${baseUrl}/api/routes/analysts`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    cache: "no-store",
  }).then((res) => res.json());

  return (
    <div className="p-6">
      <div className="w-full">
        <Table01DividerLineAnaliysts analystsData={analystsData} />
      </div>
    </div>
  );
}
