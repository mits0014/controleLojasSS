// app/dashboard/analysts/loading.tsx
import { LoadingIndicator } from "@/components/application/loading-indicator/loading-indicator"; // Use o ícone de loading que preferir

export default function LoadingAnalysts() {
    return (
        <div className="flex h-[80vh] w-full items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                {/* Substitua pelo seu componente de Spinner/Loading */}
                <LoadingIndicator size="md" type="line-spinner" label="Carregando analistas..." />
            </div>
        </div>
    );
}