export default async function FranchiseDetailsPage(
  props: { params: Promise<{ id: string }> }
) {
  const params = await props.params;

  return (
    <div className="p-6 bg-primary min-h-full">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-primary">Franchise Details: {params.id}</h1>
        <p className="mt-2 text-sm text-tertiary">
          View configuration, documents, integrations, and customizations for this franchise.
        </p>
      </div>
      
      {/* Configuration Area */}
      <div className="bg-primary rounded-lg border border-secondary shadow-sm p-6 mb-6 transition-colors">
        <h3 className="text-lg font-medium text-primary mb-4">API Key & Rules</h3>
        <div className="h-24 bg-secondary border border-secondary rounded-md animate-pulse"></div>
      </div>
    </div>
  );
}
