import { cookies } from 'next/headers';
import { TableCustomizations } from '@/components/application/table/tableCustomizations';

async function getCustomizationsData() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/api/routes/customizations`, {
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

export default async function CustomizationsPage() {
  const data = await getCustomizationsData();

  return (
    <div className="p-6 bg-secundary min-h-full">
      <TableCustomizations customizationsData={data} />
    </div>
  );
}
