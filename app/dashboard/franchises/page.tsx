import { cookies } from 'next/headers';
import { TableFranchises } from '@/components/application/table/tableFranchises';

async function getFranchisesData() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/routes/franchises`, {
      method: "GET",
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      cache: 'no-store'
    });

    if (!res.ok) return { success: false, data: [] };
    return await res.json();
  } catch (error) {
    return { success: false, data: [] };
  }
}

export default async function FranchisesPage() {
  const data = await getFranchisesData();

  return (
    <div className="p-6 bg-secundary min-h-full">
      {/* Table UI mapped to Postgres Franchise entity */}
      <TableFranchises franchisesData={data} />
    </div>
  );
}
