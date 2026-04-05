'use client'

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Edit01, Trash01, RefreshCw01, Eye } from "@untitledui/icons";
import type { SortDescriptor } from "react-aria-components";
import { PaginationPageMinimalCenter } from "@/components/application/pagination/pagination";
import { Table, TableCard } from "@/components/application/table/table";
import { Badge, BadgeWithDot } from "@/components/base/badges/badges";
import { ButtonUtility } from "@/components/base/buttons/button-utility";
import { Button } from "@/components/base/buttons/button";
import { DropdownIconSimple } from "@/components/base/dropdown/dropdown-icon-simple";
import { DocumentPicker } from "@/components/application/forms/documentPicker";
import { DocumentBadges, DocumentBadgeFile } from "@/components/application/ui/documentBadges";
import { Plus, Link } from "lucide-react";

export interface Customization {
    id: number;
    name: string;
    description: string | null;
    active: boolean;
    createdAt: string;
    updatedAt: string;
    documentLinks?: DocumentBadgeFile[];
}

export interface CustomizationsApiResponse {
    success: boolean;
    data: Customization[];
}

const defaultCustomizations: CustomizationsApiResponse = {
    success: true,
    data: []
};

interface TableProps {
    customizationsData?: CustomizationsApiResponse;
    franchiseId?: string;
}

export const TableCustomizations = ({ customizationsData = defaultCustomizations, franchiseId }: TableProps) => {
    const router = useRouter();
    const itemsPerPage = 10;
    const [currentPage, setCurrentPage] = useState(1);

    const [filterFranchiseId, setFilterFranchiseId] = useState<string>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [localData, setLocalData] = useState<Customization[]>(customizationsData?.data || []);
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
        column: "name",
        direction: "ascending",
    });

    // Edit UI States
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editData, setEditData] = useState<{ name: string, description: string, active: boolean, documentIds: number[] }>({ name: '', description: '', active: false, documentIds: [] });
    const [isSaving, setIsSaving] = useState(false);
    const [isUnlinking, setIsUnlinking] = useState(false);

    // Delete UI States
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [deleteConfirmName, setDeleteConfirmName] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    const [selectedKeys, setSelectedKeys] = useState<any>(new Set());
    const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
    const [isLinking, setIsLinking] = useState(false);
    const [franchises, setFranchises] = useState<{ id: number; name: string }[]>([]);
    const [selectedFranchiseId, setSelectedFranchiseId] = useState<number | null>(null);

    // Fetch franchises para o Modal de Ligar e para o Filtro
    useEffect(() => {
        const token = getAuthToken();
        fetch('/api/routes/franchises', { headers: { Authorization: `Bearer ${token}` } })
            .then(r => r.json())
            .then(res => {
                if (res.success && res.data) setFranchises(res.data);
            })
            .catch(e => console.error("Falha ao buscar franquias", e));
    }, []);

    // Effect para atualizar os dados baseados no filtro de Franquia
    useEffect(() => {
        const fetchFilters = async () => {
            const token = getAuthToken();
            const headers = { Authorization: `Bearer ${token}` };

            // ✅ Se vier franchiseId via prop → ignora filtro
            if (franchiseId) {
                const res = await fetch(`/api/routes/franchises/${franchiseId}/customizations`, { headers });
                const json = await res.json();

                if (json.success) {
                    const mapped = json.data.map((c: any) => ({
                        id: c.customizationId,
                        name: c.customizationName,
                        description: null,
                        active: c.active,
                        createdAt: c.activatedAt,
                        updatedAt: c.updatedAt,
                        documentLinks: c.customizationDocuments,
                    }));

                    setLocalData(mapped);
                }

                return;
            }

            // ✅ Se não tiver franchiseId e filtro for ALL
            if (filterFranchiseId === 'all') {
                const res = await fetch('/api/routes/customizations', { headers });
                const json = await res.json();

                if (json.success) setLocalData(json.data);
                return;
            }

            // ✅ Caso contrário usa filtro
            const res = await fetch(`/api/routes/franchises/${filterFranchiseId}/customizations`, { headers });
            const json = await res.json();

            if (json.success) {
                const mapped = json.data.map((c: any) => ({
                    id: c.customizationId,
                    name: c.customizationName,
                    description: null,
                    active: c.active,
                    createdAt: c.activatedAt,
                    updatedAt: c.updatedAt,
                    documentLinks: c.customizationDocuments,
                }));

                setLocalData(mapped);
            }
        };

        fetchFilters();
    }, [filterFranchiseId, franchiseId, refreshTrigger]); // ✅ adicionar franchiseId e refreshTrigger aqui

    const handleLinkToFranchise = async () => {
        if (!selectedFranchiseId) return;
        setIsLinking(true);
        try {
            const token = getAuthToken();
            const keysArray = selectedKeys === "all" ? customizationsData.data.map(d => d.id) : Array.from(selectedKeys as Set<number>);

            for (const custId of keysArray) {
                await fetch(`/api/routes/franchises/${selectedFranchiseId}/customizations`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                    body: JSON.stringify({ customizationId: custId })
                });
            }
            setIsLinkModalOpen(false);
            setSelectedKeys(new Set());
            setSelectedFranchiseId(null);
            alert('Customizações vinculadas com sucesso!');
            setRefreshTrigger(prev => prev + 1);
            router.refresh();
        } catch (e) {
            console.error(e);
            alert('Erro ao vincular customizações.');
        } finally {
            setIsLinking(false);
        }
    };

    const handleUnlinkFromFranchise = async () => {
        if (!franchiseId) return;
        if (!confirm('Tem certeza que deseja desvincular as customizações selecionadas desta franquia?')) return;
        setIsUnlinking(true);
        try {
            const token = getAuthToken();
            const keysArray = selectedKeys === "all" ? customizationsData.data.map(d => d.id) : Array.from(selectedKeys as Set<number>);

            for (const custId of keysArray) {
                await fetch(`/api/routes/franchises/${franchiseId}/customizations`, {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                    body: JSON.stringify({ customizationId: custId })
                });
            }
            setSelectedKeys(new Set());
            alert('Customizações desvinculadas com sucesso!');
            setRefreshTrigger(prev => prev + 1);
            router.refresh();
        } catch (e) {
            console.error(e);
            alert('Erro ao desvincular customizações.');
        } finally {
            setIsUnlinking(false);
        }
    };

    // Create UI States
    const [isCreating, setIsCreating] = useState(false);
    const [createData, setCreateData] = useState<{ name?: string, description?: string, documentIds?: number[] }>({ name: '', description: '', documentIds: [] });
    const [isSavingNew, setIsSavingNew] = useState(false);

    // Auth Token Extractor (Client Side)
    const getAuthToken = () => {
        const match = document.cookie.match(new RegExp('(^| )token=([^;]+)'));
        return match ? decodeURIComponent(match[2]) : '';
    };

    // Actions
    const handleRefresh = () => {
        setRefreshTrigger(prev => prev + 1);
        router.refresh();
    };

    const handleCreateCustomization = async () => {
        setIsSavingNew(true);
        try {
            const token = getAuthToken();
            const res = await fetch(`/api/routes/customizations`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(createData)
            });
            if (res.ok) {
                setIsCreating(false);
                setCreateData({ name: '', description: '', documentIds: [] });
                setRefreshTrigger(prev => prev + 1);
                router.refresh();
            } else {
                alert('Falha ao criar customização. Verifique suas permissões.');
            }
        } catch (e) {
            alert('Erro inesperado ao criar.');
        } finally {
            setIsSavingNew(false);
        }
    };

    const handleEditClick = (item: Customization) => {
        setEditingId(item.id);
        const existingDocs = item.documentLinks ? item.documentLinks.map(d => d.id) : [];
        setEditData({ name: item.name, description: item.description || '', active: item.active, documentIds: existingDocs });
    };

    const handleCancelEdit = () => {
        setEditingId(null);
    };

    const handleUpdate = async (id: number) => {
        setIsSaving(true);
        try {
            const token = getAuthToken();
            const res = await fetch(`/api/routes/customizations/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(editData)
            });
            if (res.ok) {
                setEditingId(null);
                setRefreshTrigger(prev => prev + 1);
                router.refresh();
            } else {
                alert('Falha ao atualizar a customização.');
            }
        } catch (e) {
            alert('Erro inesperado ao atualizar.');
        } finally {
            setIsSaving(false);
        }
    };

    const handleDeleteClick = (item: Customization) => {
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
            const res = await fetch(`/api/routes/customizations/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });
            if (res.ok) {
                setDeletingId(null);
                setRefreshTrigger(prev => prev + 1);
                router.refresh();
            } else {
                alert('Falha ao excluir a customização. Verifique dependências.');
            }
        } catch (e) {
            alert('Erro inesperado ao excluir.');
        } finally {
            setIsDeleting(false);
        }
    };

    const sortedItems = useMemo(() => {
        let filtered = [...localData];

        if (searchTerm) {
            filtered = filtered.filter(a => a.name.toLowerCase().includes(searchTerm.toLowerCase()));
        }

        return filtered.sort((a, b) => {
            const first = a[sortDescriptor.column as keyof typeof a];
            const second = b[sortDescriptor.column as keyof typeof b];

            if ((typeof first === "number" && typeof second === "number") || (typeof first === "boolean" && typeof second === "boolean")) {
                return sortDescriptor.direction === "descending" ? Number(second) - Number(first) : Number(first) - Number(second);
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
    }, [localData, sortDescriptor, searchTerm]);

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
                    title="Customizações"
                    badge={`${sortedItems.length} registros`}
                    contentTrailing={
                        <div className="flex items-center gap-3 absolute top-5 right-4 md:right-6">
                            <input
                                type="text"
                                placeholder="Procurar customização..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                className="hidden md:block w-48 border border-primary bg-primary px-3 py-1.5 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid outline-none shadow-sm"
                            />{!franchiseId && (
                                <select
                                    value={filterFranchiseId}
                                    onChange={e => setFilterFranchiseId(e.target.value)}
                                    className="hidden xl:block border border-primary bg-primary px-3 py-1.5 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid outline-none shadow-sm cursor-pointer"
                                >
                                    <option value="all">Todas as Loja</option>
                                    {franchises.map(f => (
                                        <option key={f.id} value={f.id}>
                                            {f.name}
                                        </option>
                                    ))}
                                </select>
                            )}
                            <div className="flex flex-col md:flex-row gap-3 ml-2">
                                {((selectedKeys !== "all" && selectedKeys.size > 0) || selectedKeys === "all") && (
                                    franchiseId ? (
                                        <Button onClick={handleUnlinkFromFranchise} disabled={isUnlinking} size="sm" color="secondary" className="w-full md:w-auto border-error-primary text-error-primary hover:bg-error-secondary transition-colors">
                                            <Trash01 className="w-4 h-4 mr-2" />
                                            {isUnlinking ? "Desvinculando..." : `Desvincular (${selectedKeys === "all" ? customizationsData.data.length : selectedKeys.size})`}
                                        </Button>
                                    ) : (
                                        <Button onClick={() => setIsLinkModalOpen(true)} size="sm" color="secondary" className="w-full md:w-auto border-brand-solid text-brand-solid hover:bg-brand-super_light transition-colors">
                                            <Link className="w-4 h-4 mr-2" />
                                            Vincular ({selectedKeys === "all" ? customizationsData.data.length : selectedKeys.size})
                                        </Button>
                                    )
                                )}
                                <Button
                                    onClick={() => setIsCreating(true)}
                                    size="sm"
                                    color="primary"
                                    iconLeading={Plus}
                                >
                                    Adicionar Customização
                                </Button>
                            </div>
                            <ButtonUtility
                                onClick={handleRefresh}
                                size="sm"
                                color="tertiary"
                                tooltip="Recarregar"
                                icon={RefreshCw01}
                            />
                            <DropdownIconSimple />
                        </div>
                    }
                />
                <div className="overflow-x-auto">
                    <Table
                        aria-label="Customizations"
                        selectionMode="multiple"
                        selectedKeys={selectedKeys}
                        onSelectionChange={setSelectedKeys}
                        sortDescriptor={sortDescriptor}
                        onSortChange={setSortDescriptor}
                    >
                        <Table.Header className="bg-primary hover:bg-transparent">
                            <Table.Head id="id" label="ID" allowsSorting />
                            <Table.Head id="name" label="Nome" isRowHeader allowsSorting />
                            <Table.Head id="documents" label="Documentos" />
                            <Table.Head id="description" label="Descrição" allowsSorting />
                            <Table.Head id="active" label="Status" allowsSorting />
                            <Table.Head id="createdAt" label="Criação" allowsSorting className="md:hidden xl:table-cell" />
                            <Table.Head id="actions" />
                        </Table.Header>

                        <Table.Body items={paginatedItems} dependencies={[editingId, editData, isSaving]}>
                            {(item) => (
                                <Table.Row id={item.id} className="odd:bg-secondary">
                                    {editingId === item.id ? (
                                        <>
                                            <Table.Cell>
                                                <p className="text-sm font-medium text-primary">{item.id}</p>
                                            </Table.Cell>
                                            <Table.Cell>
                                                <input
                                                    className="w-full border border-primary bg-primary px-2 py-1.5 text-sm rounded-md focus:ring-1 focus:ring-brand-solid outline-none text-primary"
                                                    value={editData.name}
                                                    onChange={e => setEditData({ ...editData, name: e.target.value })}
                                                    placeholder="Nome da Customização"
                                                />
                                            </Table.Cell>
                                            <Table.Cell>
                                                <span className="text-xs text-tertiary italic">Documentos não editáveis aqui</span>
                                            </Table.Cell>
                                            <Table.Cell>
                                                <input
                                                    className="w-full border border-primary bg-primary px-2 py-1.5 text-sm rounded-md focus:ring-1 focus:ring-brand-solid outline-none text-primary"
                                                    value={editData.description}
                                                    onChange={e => setEditData({ ...editData, description: e.target.value })}
                                                    placeholder="Descrição rápida"
                                                />
                                            </Table.Cell>
                                            <Table.Cell>
                                                <select
                                                    className="border border-primary bg-primary px-2 py-1.5 text-sm rounded-md outline-none text-primary focus:ring-1"
                                                    value={editData.active ? "true" : "false"}
                                                    onChange={e => setEditData({ ...editData, active: e.target.value === "true" })}
                                                >
                                                    <option value="true">Ativo</option>
                                                    <option value="false">Inativo</option>
                                                </select>
                                            </Table.Cell>
                                            <Table.Cell className="md:hidden xl:table-cell text-secondary text-sm">
                                                {new Date(item.createdAt).toLocaleDateString()}
                                            </Table.Cell>
                                            <Table.Cell className="px-4">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        onClick={() => handleUpdate(item.id)}
                                                        disabled={isSaving}
                                                        className="text-xs bg-brand-solid text-primary_on-brand px-3 py-1.5 rounded-md hover:bg-brand-solid_hover transition-colors font-medium disabled:opacity-50"
                                                    >
                                                        {isSaving ? "Salvando..." : "Atualizar"}
                                                    </button>
                                                    <button
                                                        onClick={handleCancelEdit}
                                                        disabled={isSaving}
                                                        className="text-xs border border-primary text-secondary bg-primary px-3 py-1.5 rounded-md hover:bg-secondary transition-colors font-medium disabled:opacity-50"
                                                    >
                                                        Cancelar
                                                    </button>
                                                </div>
                                            </Table.Cell>
                                        </>
                                    ) : (
                                        <>
                                            <Table.Cell>
                                                <p className="text-sm font-medium text-primary">{item.id}</p>
                                            </Table.Cell>
                                            <Table.Cell>
                                                <p className="text-sm font-medium text-primary">{item.name}</p>
                                            </Table.Cell>
                                            <Table.Cell>
                                                <DocumentBadges documents={item.documentLinks || []} />
                                            </Table.Cell>
                                            <Table.Cell>
                                                <p className="text-sm text-tertiary truncate max-w-[200px]" title={item.description || ''}>{item.description || '-'}</p>
                                            </Table.Cell>
                                            <Table.Cell>
                                                <BadgeWithDot size="sm" color={item.active ? "success" : "gray"} type="modern">
                                                    {item.active ? "Ativo" : "Inativo"}
                                                </BadgeWithDot>
                                            </Table.Cell>
                                            <Table.Cell className="md:hidden xl:table-cell text-secondary text-sm">
                                                {new Date(item.createdAt).toLocaleDateString()}
                                            </Table.Cell>
                                            <Table.Cell className="px-4">
                                                <div className="flex justify-end gap-0.5">
                                                    <ButtonUtility onClick={() => handleEditClick(item)} size="xs" color="tertiary" tooltip="Editar" icon={Edit01} />
                                                    <ButtonUtility onClick={() => handleDeleteClick(item)} size="xs" color="tertiary" tooltip="Excluir" icon={Trash01} />
                                                </div>
                                            </Table.Cell>
                                        </>
                                    )}
                                </Table.Row>
                            )}
                        </Table.Body>
                    </Table>
                </div>

                <PaginationPageMinimalCenter
                    page={currentPage}
                    total={totalPages}
                    onPageChange={setCurrentPage}
                    className="px-4 py-3 md:px-6 md:pt-3 md:pb-4"
                />
            </TableCard.Root>

            {/* Modal de Exclusão Simples */}
            {deletingId !== null && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-primary p-6 rounded-xl shadow-xl border border-secondary max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
                        <h3 className="text-lg font-semibold text-primary mb-2">Confirmar Exclusão</h3>
                        <p className="text-sm text-secondary mb-5 leading-relaxed">
                            Para excluir, digite o nome exato <strong>{localData.find(a => a.id === deletingId)?.name}</strong> abaixo:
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
                                onClick={() => handleConfirmDelete(deletingId, localData.find(a => a.id === deletingId)?.name || "")}
                                disabled={isDeleting || deleteConfirmName.trim().toLowerCase().replace(/\s+/g, ' ') !== (localData.find(a => a.id === deletingId)?.name || "").trim().toLowerCase().replace(/\s+/g, ' ')}
                                className="px-4 py-2 bg-error-primary text-white rounded-lg hover:bg-error-primary_hover shadow-sm text-sm font-medium transition-colors disabled:opacity-50"
                            >
                                {isDeleting ? "Excluindo..." : "Confirmar"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal de Criação */}
            {isCreating && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-primary p-6 rounded-xl shadow-xl border border-secondary max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
                        <h3 className="text-lg font-semibold text-primary mb-5">Adicionar Customização</h3>

                        <div className="flex flex-col gap-4 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-secondary mb-1">Nome</label>
                                <input
                                    autoFocus
                                    type="text"
                                    value={createData.name}
                                    onChange={e => setCreateData(prev => ({ ...prev, name: e.target.value }))}
                                    className="w-full border border-primary bg-primary px-3 py-2 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid outline-none transition-all shadow-sm"
                                    placeholder="Nome curto e descritivo"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-secondary mb-1">Descrição</label>
                                <textarea
                                    value={createData.description}
                                    onChange={e => setCreateData(prev => ({ ...prev, description: e.target.value }))}
                                    className="w-full border border-primary bg-primary px-3 py-2 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid outline-none transition-all shadow-sm resize-none"
                                    placeholder="Descrição funcional desta regra genérica..."
                                    rows={3}
                                />
                            </div>

                            <div className="mt-2">
                                <DocumentPicker
                                    selectedIds={createData.documentIds || []}
                                    onChange={ids => setCreateData(prev => ({ ...prev, documentIds: ids }))}
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 w-full">
                            <button
                                onClick={() => setIsCreating(false)}
                                disabled={isSavingNew}
                                className="px-4 py-2 border border-primary bg-primary text-secondary rounded-lg hover:bg-secondary text-sm font-medium transition-colors disabled:opacity-50"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={handleCreateCustomization}
                                disabled={isSavingNew || !createData.name}
                                className="px-4 py-2 bg-brand-solid text-primary_on-brand rounded-lg hover:bg-brand-solid_hover shadow-sm text-sm font-medium transition-colors disabled:opacity-50"
                            >
                                {isSavingNew ? "Criando..." : "Confirmar"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {isLinkModalOpen && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-primary p-6 rounded-xl shadow-xl border border-secondary max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
                        <h3 className="text-lg font-semibold text-primary mb-2">Vincular Customizações</h3>
                        <p className="text-sm text-secondary mb-5 leading-relaxed">
                            Selecione a franquia destino para injetar as customizações selecionadas.
                        </p>

                        <div className="flex flex-col gap-4 mb-6">
                            <div>
                                <label className="block text-xs font-medium text-secondary mb-1">Franquia Destino</label>
                                <select
                                    className="w-full border border-primary bg-primary px-3 py-2 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid outline-none transition-all shadow-sm"
                                    value={selectedFranchiseId || ''}
                                    onChange={e => setSelectedFranchiseId(parseInt(e.target.value, 10))}
                                >
                                    <option value="" disabled>Selecione uma franquia...</option>
                                    {franchises.map(f => (
                                        <option key={f.id} value={f.id}>{f.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 w-full">
                            <button
                                onClick={() => setIsLinkModalOpen(false)}
                                disabled={isLinking}
                                className="px-4 py-2 border border-primary bg-primary text-secondary rounded-lg hover:bg-secondary text-sm font-medium transition-colors disabled:opacity-50"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={handleLinkToFranchise}
                                disabled={!selectedFranchiseId || isLinking}
                                className="px-4 py-2 bg-brand-solid text-primary_on-brand rounded-lg hover:bg-brand-solid_hover shadow-sm text-sm font-medium transition-colors disabled:opacity-50"
                            >
                                {isLinking ? "Vinculando..." : "Confirmar"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
