import { cookies } from "next/headers";
import { Table04AlternatingFills } from "@/components/application/table/tableFiles";

export default async function DocumentsPage({ searchParams }: { searchParams: Promise<{ name?: string, id?: string }> }) {
  const { name, id } = await searchParams;
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
  let url = `${baseUrl}/api/routes/documents`;
  let isSingleObject = false;

  if (id) {
    url = `${baseUrl}/api/routes/documents/${id}`;
    isSingleObject = true;
  } else if (name) {
    url = `${baseUrl}/api/routes/documents?name=${encodeURIComponent(name)}`;
  }

  const documentsData = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    cache: "no-store",
  }).then((res) => {
    if(!res.ok) return { success: false, data: [] };
    return res.json();
  }).catch(() => ({ success: false, data: [] }));

  // Formata a resposta para Array se for a rota de getById:
  if (isSingleObject && documentsData.success && documentsData.data && !Array.isArray(documentsData.data)) {
    documentsData.data = [documentsData.data];
  }

  return (
    <div className="p-6 bg-primary w-full">
      <Table04AlternatingFills documentsData={documentsData} />
    </div>
  );
}
