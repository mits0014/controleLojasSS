import { TableRules } from "@/components/application/table/tableRules";
import { cookies } from "next/headers";

async function getRules() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/routes/rules`, {
    headers: {
      Authorization: `Bearer ${token}`
    },
    next: { revalidate: 0 }
  });

  if (!res.ok) {
    return { success: false, data: [] };
  }

  return res.json();
}

export default async function RulesPage() {
  const rulesData = await getRules();

  return (
    <div className="p-4 md:p-6 bg-secondary min-h-full">
      <TableRules rulesData={rulesData} />
    </div>
  );
}
