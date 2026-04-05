'use client';
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { UploadCloud02, RefreshCw01, SearchSm, Download01, Trash01 } from "@untitledui/icons";
import type { SortDescriptor } from "react-aria-components";
import { PaginationPageMinimalCenter } from "@/components/application/pagination/pagination";
import { Table, TableCard } from "@/components/application/table/table";
import { Button } from "@/components/base/buttons/button";
import { ButtonUtility } from "@/components/base/buttons/button-utility";
import { DropdownIconSimple } from "@/components/base/dropdown/dropdown-icon-simple";

export interface DocumentFile {
    id: number;
    filePath: string;
    nameFile: string;
    version: number;
    uploadedAt: string;
    updatedAt: string;
    uploadedById: number;
    updatedById: number;
}

export interface DocumentsApiResponse {
    success: boolean;
    data: DocumentFile[];
}

const defaultDocuments: DocumentsApiResponse = {
    success: true,
    data: []
};

interface TableProps {
    documentsData?: DocumentsApiResponse;
}

export const Table04AlternatingFills = ({ documentsData = defaultDocuments }: TableProps) => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const itemsPerPage = 10;
    const [currentPage, setCurrentPage] = useState(1);

    // Sort
    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
        column: "uploadedAt",
        direction: "descending",
    });

    // Search
    const [searchTerm, setSearchTerm] = useState("");
    const [searchField, setSearchField] = useState<"id" | "nameFile">("nameFile");

    // Upload Modal States
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
    const [isSubmittingUpload, setIsSubmittingUpload] = useState(false);
    const [uploadFileSelected, setUploadFileSelected] = useState<File | null>(null);
    const [uploadFileName, setUploadFileName] = useState("");
    const [uploadFileVersion, setUploadFileVersion] = useState("1.0");

    // Delete UI States
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [deleteConfirmName, setDeleteConfirmName] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    // Auth Token Extractor (Client Side)
    const getAuthToken = () => {
        const match = document.cookie.match(new RegExp('(^| )token=([^;]+)'));
        return match ? decodeURIComponent(match[2]) : '';
    };

    const handleRefresh = () => {
        router.refresh();
    };

    const handleConfirmUpload = async () => {
        if (!uploadFileSelected) return;
        setIsSubmittingUpload(true);

        try {
            const token = getAuthToken();
            const safeFileName = encodeURIComponent((uploadFileName || uploadFileSelected.name).replace(/\s+/g, "_"));
            const filePath = `uploads/${Date.now()}_${safeFileName}`;

            // 1. Backend gera URL assinada
            const signRes = await fetch(`/api/routes/documents/file`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ path: filePath })
            });

            if (!signRes.ok) throw new Error("Erro na comunicação com a API (Signed URL)");
            const signData = await signRes.json();
            if (!signData.success || !signData.data?.signedUrl) throw new Error(signData.error || "Falha ao assinar URL");

            // 2. Frontend faz upload via Supabase JS (conforme documentação)
            const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xyz.supabase.co';
            const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy';
            const supabase = createClient(supabaseUrl, supabaseAnonKey);

            const { data: uploadData, error: uploadError } = await supabase.storage
                .from('documentos')
                .uploadToSignedUrl(filePath, signData.data.token, uploadFileSelected);

            if (uploadError) throw new Error(`Supabase Upload Error: ${uploadError.message}`);

            const { data: publicUrlData } = supabase.storage.from('documentos').getPublicUrl(filePath);
            const finalFilePath = publicUrlData.publicUrl;

            // 3. Frontend informa backend (registra documento no Postgres)
            const saveRes = await fetch(`/api/routes/documents`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    nameFile: uploadFileName || uploadFileSelected.name,
                    filePath: finalFilePath, // Salva a URL Pública Absoluta
                    version: parseFloat(uploadFileVersion || "1.0")
                })
            });

            if (!saveRes.ok) {
                const errorData = await saveRes.json().catch(() => ({}));
                throw new Error(errorData.error || "Erro ao salvar metadata no backend");
            }

            alert("Upload concluído com sucesso!");
            router.refresh();
            setIsSubmittingUpload(false);
            setIsUploadModalOpen(false);
            setUploadFileSelected(null);
            setUploadFileName("");
            setUploadFileVersion("1.0");
        } catch (e: any) {
            alert(`Erro: ${e.message}`);
            setIsSubmittingUpload(false);
        }
    };

    const handleDeleteClick = (item: DocumentFile) => {
        setDeletingId(item.id);
        setDeleteConfirmName("");
    };

    const handleConfirmDelete = async (id: number, expectedName: string) => {
        const normalize = (str: string) => str.trim().toLowerCase().replace(/\s+/g, ' ');
        if (normalize(deleteConfirmName) !== normalize(expectedName)) {
            alert("O nome digitado não confere com o original.");
            return;
        }
        setIsDeleting(true);
        try {
            const token = getAuthToken();
            const res = await fetch(`/api/routes/documents/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });
            if (res.ok) {
                setDeletingId(null);
                router.refresh(); 
            } else {
                alert('Falha ao excluir o documento.');
            }
        } catch (e) {
            alert('Erro inesperado ao excluir.');
        } finally {
            setIsDeleting(false);
        }
    };

    const sortedItems = useMemo(() => {
        if (!documentsData?.data || !Array.isArray(documentsData.data)) {
            return [];
        }

        let filtered = documentsData.data;

        // Filtro Híbrido:
        // Mantém filtro JS rodando enquanto digita. Mas se o usuário apertou Enter
        // e a URL bate rigorosamente com o termo buscado, desativa o filtro JS local
        // para aproveitar a busca poderosa Unaccent do Backend.
        const urlIdParam = searchParams.get('id');
        const urlNameParam = searchParams.get('name');

        const hasUrlSearchRun =
            (searchField === 'id' && urlIdParam === searchTerm) ||
            (searchField === 'nameFile' && urlNameParam === searchTerm);

        if (searchTerm.trim() !== '' && !hasUrlSearchRun) {
            const lowerSearch = searchTerm.toLowerCase();
            filtered = filtered.filter(doc => {
                if (searchField === "id") return doc.id.toString().includes(lowerSearch);
                if (searchField === "nameFile") return doc.nameFile.toLowerCase().includes(lowerSearch);
                return true;
            });
        }

        // 2. Ordenação
        return filtered.sort((a, b) => {
            const first = a[sortDescriptor.column as keyof typeof a];
            const second = b[sortDescriptor.column as keyof typeof b];

            if (typeof first === "number" && typeof second === "number") {
                return sortDescriptor.direction === "descending" ? second - first : first - second;
            }

            if (typeof first === "string" && typeof second === "string") {
                let cmp = first.localeCompare(second);
                if (sortDescriptor.direction === "descending") {
                    cmp *= -1;
                }
                return cmp;
            }
            return 0;
        });
    }, [documentsData.data, sortDescriptor, searchTerm, searchField]);

    const totalPages = Math.ceil(sortedItems.length / itemsPerPage) || 1;

    const paginatedItems = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        return sortedItems.slice(start, end);
    }, [sortedItems, currentPage, itemsPerPage]);

    return (
        <>
            <TableCard.Root>
                <TableCard.Header
                    title="Documentos"
                    badge={`${sortedItems.length} arquivos`}
                    contentTrailing={
                        <div className="flex items-center gap-3 w-full md:w-auto mt-4 md:mt-0">
                            {/* Bloco de Pesquisa */}
                            <div className="flex items-center border border-primary bg-primary rounded-md focus-within:ring-1 focus-within:ring-brand-solid focus-within:border-brand-solid overflow-hidden shadow-sm transition-all h-9">
                                <select
                                    className="h-full bg-secondary border-r border-primary px-3 text-xs text-primary outline-none cursor-pointer"
                                    value={searchField}
                                    onChange={(e) => setSearchField(e.target.value as "id" | "nameFile")}
                                >
                                    <option value="nameFile">Por Nome</option>
                                    <option value="id">Por ID</option>
                                </select>
                                <div className="flex items-center px-3 gap-2 bg-primary">
                                    <SearchSm className="size-4 text-tertiary" />
                                    <input
                                        type="text"
                                        placeholder="Pesquisar... (Enter)"
                                        value={searchTerm}
                                        onChange={(e) => {
                                            setSearchTerm(e.target.value);
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                setCurrentPage(1);
                                                if (searchTerm.trim() !== '') {
                                                    if (searchField === 'id') router.push(`?id=${searchTerm}`);
                                                    if (searchField === 'nameFile') router.push(`?name=${searchTerm}`);
                                                } else {
                                                    router.push(`?`);
                                                }
                                            }
                                        }}
                                        className="h-full bg-transparent text-sm w-36 md:w-56 outline-none text-primary placeholder-tertiary"
                                    />
                                </div>
                            </div>

                            <ButtonUtility
                                onClick={handleRefresh}
                                size="sm"
                                color="tertiary"
                                tooltip="Recarregar"
                                icon={RefreshCw01}
                            />
                            <Button
                                onClick={() => setIsUploadModalOpen(true)}
                                size="sm"
                                color="primary"
                                iconLeading={UploadCloud02}
                            >
                                Upload
                            </Button>
                        </div>
                    }
                />
                <Table aria-label="Documents Table" selectionMode="multiple" sortDescriptor={sortDescriptor} onSortChange={setSortDescriptor}>
                    <Table.Header className="bg-primary hover:bg-transparent">
                        <Table.Head id="id" label="ID" allowsSorting />
                        <Table.Head id="nameFile" label="Nome do Arquivo" isRowHeader allowsSorting />
                        <Table.Head id="version" label="Versão" allowsSorting />
                        <Table.Head id="uploadedAt" label="Data de Upload" allowsSorting />
                        <Table.Head id="uploadedById" label="Autor (ID)" allowsSorting />
                        <Table.Head id="actions" />
                    </Table.Header>
                    <Table.Body items={paginatedItems}>
                        {(item) => (
                            <Table.Row id={item.id} className="odd:bg-secondary">
                                <Table.Cell className="whitespace-nowrap">
                                    <p className="text-sm font-medium text-primary">{item.id}</p>
                                </Table.Cell>
                                <Table.Cell className="whitespace-nowrap">
                                    <p className="text-sm font-medium text-primary">{item.nameFile}</p>
                                </Table.Cell>
                                <Table.Cell className="whitespace-nowrap">
                                    <span className="text-sm text-tertiary">v{item.version}</span>
                                </Table.Cell>
                                <Table.Cell className="whitespace-nowrap text-secondary text-sm">
                                    {new Date(item.uploadedAt).toLocaleString()}
                                </Table.Cell>
                                <Table.Cell className="whitespace-nowrap">
                                    <span className="text-sm text-tertiary">{item.uploadedById}</span>
                                </Table.Cell>
                                <Table.Cell className="px-4">
                                    <div className="flex items-center justify-end gap-1">
                                        <ButtonUtility 
                                            onClick={() => {
                                                const url = item.filePath.startsWith('http') 
                                                    ? item.filePath 
                                                    : `${process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ufolzvvqwvnumehxeyaa.supabase.co'}/storage/v1/object/public/documentos/${item.filePath}`;
                                                window.open(url, "_blank");
                                            }} 
                                            size="xs" 
                                            color="tertiary" 
                                            tooltip="Baixar" 
                                            icon={Download01} 
                                        />
                                        <ButtonUtility onClick={() => handleDeleteClick(item)} size="xs" color="tertiary" tooltip="Excluir" icon={Trash01} />
                                    </div>
                                </Table.Cell>
                            </Table.Row>
                        )}
                    </Table.Body>
                </Table>

                <PaginationPageMinimalCenter
                    page={currentPage}
                    total={totalPages}
                    onPageChange={setCurrentPage}
                    className="px-4 py-3 md:px-6 md:pt-3 md:pb-4"
                />
            </TableCard.Root>

            {/* Modal de Upload */}
            {isUploadModalOpen && (
                <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-primary p-6 rounded-xl shadow-xl border border-secondary max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
                        <h3 className="text-lg font-semibold text-primary mb-2">Fazer Upload de Arquivo</h3>
                        <p className="text-sm text-secondary mb-5 leading-relaxed">
                            Selecione o documento do seu computador para armazená-lo.
                        </p>

                        <div className="flex flex-col gap-4 mb-6">
                            <div className="border-2 border-dashed border-secondary hover:border-brand-solid bg-secondary/50 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer transition-colors relative">
                                <UploadCloud02 className="size-8 text-quaternary mb-3" />
                                <span className="text-sm font-medium text-primary">Clique para escolher um arquivo</span>
                                <span className="text-xs text-tertiary mt-1">
                                    {uploadFileSelected ? uploadFileSelected.name : "Nenhum arquivo selecionado"}
                                </span>
                                <input
                                    type="file"
                                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                                    onChange={(e) => {
                                        if (e.target.files && e.target.files.length > 0) {
                                            const file = e.target.files[0];
                                            setUploadFileSelected(file);
                                            setUploadFileName(file.name);
                                        }
                                    }}
                                />
                            </div>

                            {/* Detalhes do Arquivo (Renderizados Condicionalmente) */}
                            {uploadFileSelected && (
                                <div className="flex flex-col gap-4 mt-2 animate-in slide-in-from-top-2 duration-200">
                                    <div>
                                        <label className="block text-sm font-medium text-secondary mb-1">Nome do Arquivo</label>
                                        <input
                                            type="text"
                                            value={uploadFileName}
                                            onChange={(e) => setUploadFileName(e.target.value)}
                                            className="w-full border border-primary bg-primary px-3 py-2 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid focus:border-brand-solid outline-none shadow-sm"
                                            placeholder="Nome sugerido para o arquivo..."
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-secondary mb-1">Versão</label>
                                        <input
                                            type="text"
                                            value={uploadFileVersion}
                                            onChange={(e) => setUploadFileVersion(e.target.value)}
                                            className="w-full border border-primary bg-primary px-3 py-2 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid focus:border-brand-solid outline-none shadow-sm"
                                            placeholder="Ex: 1.0"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="flex justify-end gap-3 w-full">
                            <button
                                onClick={() => {
                                    setIsUploadModalOpen(false);
                                    setUploadFileSelected(null);
                                    setUploadFileName("");
                                    setUploadFileVersion("1.0");
                                }}
                                className="px-4 py-2 border border-primary bg-primary text-secondary rounded-lg hover:bg-secondary text-sm font-medium transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={handleConfirmUpload}
                                disabled={!uploadFileSelected || isSubmittingUpload}
                                className="px-4 py-2 bg-brand-solid text-primary_on-brand rounded-lg hover:bg-brand-solid_hover shadow-sm text-sm font-medium transition-colors disabled:opacity-50"
                            >
                                {isSubmittingUpload ? "Enviando..." : "Fazer Upload"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal de Exclusão Simples com Portal Simulation */}
            {deletingId !== null && (
                <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-primary p-6 rounded-xl shadow-xl border border-secondary max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
                        <h3 className="text-lg font-semibold text-primary mb-2">Confirmar Exclusão</h3>
                        <p className="text-sm text-secondary mb-5 leading-relaxed">
                            Para excluir o documento, digite o nome exato <strong>{documentsData?.data?.find(d => d.id === deletingId)?.nameFile}</strong> abaixo:
                        </p>
                        <input
                            autoFocus
                            type="text"
                            value={deleteConfirmName}
                            onChange={e => setDeleteConfirmName(e.target.value)}
                            className="w-full border border-primary bg-primary px-3 py-2 text-sm text-primary rounded-md focus:ring-1 focus:ring-error-primary focus:border-error-primary outline-none mb-6 transition-all shadow-sm"
                            placeholder="Nome de segurança"
                        />
                        <div className="flex justify-end gap-3 w-full">
                            <button
                                onClick={() => setDeletingId(null)}
                                disabled={isDeleting}
                                className="px-4 py-2 border border-primary bg-primary text-secondary rounded-lg hover:bg-secondary text-sm font-medium transition-colors disabled:opacity-50"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={() => handleConfirmDelete(deletingId, documentsData?.data?.find(d => d.id === deletingId)?.nameFile || "")}
                                disabled={isDeleting || deleteConfirmName.trim().toLowerCase().replace(/\s+/g, ' ') !== (documentsData?.data?.find(d => d.id === deletingId)?.nameFile || "").trim().toLowerCase().replace(/\s+/g, ' ')}
                                className="px-4 py-2 bg-error-primary text-white rounded-lg hover:bg-error-primary_hover shadow-sm text-sm font-medium transition-colors disabled:opacity-50"
                            >
                                {isDeleting ? "Excluindo..." : "Confirmar Exclusão"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
