import { cookies } from 'next/headers';
import FranchiseDetailsClient from './FranchiseDetailsClient';
import { notFound } from 'next/navigation';

async function fetchData(url: string, token: string | undefined) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}${url}`, {
      method: "GET",
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      cache: 'no-store'
    });
    if (!res.ok) return { success: false, data: null };
    return await res.json();
  } catch (error) {
    return { success: false, data: null };
  }
}

export default async function FranchiseDetailsPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  const [
    franchiseRes,
    integrationsRes,
    customizationsRes,
    rulesRes
  ] = await Promise.all([
    fetchData(`/api/routes/franchises/${params.id}`, token),
    fetchData(`/api/routes/franchises/${params.id}/integrations`, token),
    fetchData(`/api/routes/franchises/${params.id}/customizations`, token),
    fetchData(`/api/routes/franchises/${params.id}/rules`, token)
  ]);

  if (!franchiseRes.success || !franchiseRes.data) {
    return notFound();
  }

  return (
    <div className="p-6 bg-secundary min-h-full">
      <FranchiseDetailsClient 
        id={params.id}
        initialFranchiseData={franchiseRes}
        initialIntegrationsData={integrationsRes}
        initialCustomizationsData={customizationsRes}
        initialRulesData={rulesRes}
      />
    </div>
  );
}
