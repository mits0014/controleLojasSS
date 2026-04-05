'use client'

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Edit01, Trash01, RefreshCw01, Eye } from "@untitledui/icons";
import type { SortDescriptor } from "react-aria-components";
import { PaginationPageMinimalCenter } from "@/components/application/pagination/pagination";
import { Table, TableCard } from "@/components/application/table/table";
import { Badge, BadgeWithDot } from "@/components/base/badges/badges";
import { ButtonUtility } from "@/components/base/buttons/button-utility";
import { Button } from "@/components/base/buttons/button";
import { DropdownIconSimple } from "@/components/base/dropdown/dropdown-icon-simple";
import { InfoIcon, PersonStandingIcon, Plus, ArrowRight } from "lucide-react";

export interface Franchise {
    id: number;
    name: string;
    specialService: boolean;
    active: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface FranchisesApiResponse {
    success: boolean;
    data: Franchise[];
}

const defaultFranchises: FranchisesApiResponse = {
    success: true,
    data: []
};

interface TableProps {
    franchisesData?: FranchisesApiResponse;
}

export const TableFranchises = ({ franchisesData = defaultFranchises }: TableProps) => {
    const router = useRouter();
    const itemsPerPage = 10;
    const [currentPage, setCurrentPage] = useState(1);

    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
        column: "name",
        direction: "ascending",
    });

    // Edit UI States
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editData, setEditData] = useState<{ name: string, specialService: boolean, active: boolean }>({ name: '', specialService: false, active: false });
    const [isSaving, setIsSaving] = useState(false);

    // Delete UI States
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [deleteConfirmName, setDeleteConfirmName] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    // Create UI States
    const [isCreating, setIsCreating] = useState(false);
    const [createData, setCreateData] = useState({ name: '', specialService: false });
    const [isSavingNew, setIsSavingNew] = useState(false);

    // Responsibilities UI States
    const [isRespModalOpen, setIsRespModalOpen] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [selectedFranchiseForResp, setSelectedFranchiseForResp] = useState<Franchise | null>(null);
    const [isSavingResp, setIsSavingResp] = useState(false);
    const [isLoadingResp, setIsLoadingResp] = useState(false);
    const [respData, setRespData] = useState<{ mainAnalystId: number | '', backupAnalystId: number | '' }>({ mainAnalystId: '', backupAnalystId: '' });
    const [analysts, setAnalysts] = useState<{ id: number, name: string }[]>([]);

    // Auth Token Extractor (Client Side)
    const getAuthToken = () => {
        const match = document.cookie.match(new RegExp('(^| )token=([^;]+)'));
        return match ? decodeURIComponent(match[2]) : '';
    };

    // Actions
    const handleRefresh = () => {
        router.refresh();
    };

    const handleCreateFranchise = async () => {
        setIsSavingNew(true);
        try {
            const token = getAuthToken();
            const res = await fetch(`/api/routes/franchises`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(createData)
            });
            if (res.ok) {
                setIsCreating(false);
                setCreateData({ name: '', specialService: false });
                router.refresh();
            } else {
                alert('Falha ao criar franquia. Verifique suas permissões.');
            }
        } catch (e) {
            alert('Erro inesperado ao criar.');
        } finally {
            setIsSavingNew(false);
        }
    };

    const handleEditClick = (item: Franchise) => {
        setEditingId(item.id);
        setEditData({ name: item.name, specialService: item.specialService, active: item.active });
    };

    const handleCancelEdit = () => {
        setEditingId(null);
    };

    const handleUpdate = async (id: number) => {
        setIsSaving(true);
        try {
            const token = getAuthToken();
            const res = await fetch(`/api/routes/franchises/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(editData)
            });
            if (res.ok) {
                setEditingId(null);
                router.refresh();
            } else {
                alert('Falha ao atualizar a franquia.');
            }
        } catch (e) {
            alert('Erro inesperado ao atualizar.');
        } finally {
            setIsSaving(false);
        }
    };

    const handleDeleteClick = (item: Franchise) => {
        setDeletingId(item.id);
        setDeleteConfirmName("");
    };

    const handleConfirmDelete = async (id: number, expectedName: string) => {
        if (deleteConfirmName !== expectedName) {
            alert("O nome digitado não confere com o original.");
            return;
        }
        setIsDeleting(true);
        try {
            const token = getAuthToken();
            // Apenas inativação da franquia (Soft Delete) ou Exclusão Física se API suportar
            // Vamos testar Exclusão com DELETE:
            const res = await fetch(`/api/routes/franchises/${id}`, {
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
                alert('Falha ao excluir a franquia. Verifique dependências ou chaves estrangeiras.');
            }
        } catch (e) {
            alert('Erro inesperado ao excluir.');
        } finally {
            setIsDeleting(false);
        }
    };

    const handleOpenRespModal = async (franchise: Franchise) => {
        setSelectedFranchiseForResp(franchise);
        setIsRespModalOpen(true);
        setIsLoadingResp(true);
        setRespData({ mainAnalystId: '', backupAnalystId: '' });

        try {
            const token = getAuthToken();
            const headers = { 'Authorization': `Bearer ${token}` };

            // Fetch Analysts
            const analystsRes = await fetch('/api/routes/analysts', { headers });
            if (analystsRes.ok) {
                const analystsJson = await analystsRes.json();
                if (analystsJson.success) setAnalysts(analystsJson.data);
            }

            // Fetch current responsibilities
            const respRes = await fetch(`/api/routes/franchises/${franchise.id}/responsibilities`, { headers });
            if (respRes.ok) {
                const respJson = await respRes.json();
                if (respJson.success && respJson.data && respJson.data.length > 0) {
                    // Assuming the API returns a list and we care about the most recent/active one
                    const current = respJson.data[0];
                    setRespData({
                        mainAnalystId: current.mainAnalystId || '',
                        backupAnalystId: current.backupAnalystId || ''
                    });
                }
            }
        } catch (e) {
            console.error("Failed to load responsibilities data", e);
        } finally {
            setIsLoadingResp(false);
        }
    };

    const handleSaveResp = async () => {
        if (!selectedFranchiseForResp || !respData.mainAnalystId) return;
        setIsSavingResp(true);
        try {
            const token = getAuthToken();
            const payload = {
                mainAnalystId: Number(respData.mainAnalystId),
                backupAnalystId: respData.backupAnalystId ? Number(respData.backupAnalystId) : undefined
            };

            const res = await fetch(`/api/routes/franchises/${selectedFranchiseForResp.id}/responsibilities`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                setIsRespModalOpen(false);
                alert("Responsáveis atualizados com sucesso!");
                router.refresh();
            } else {
                alert("Falha ao salvar responsáveis.");
            }
        } catch (e) {
            alert("Erro inesperado ao salvar.");
        } finally {
            setIsSavingResp(false);
        }
    };

    const sortedItems = useMemo(() => {
        if (!franchisesData?.data || !Array.isArray(franchisesData.data)) {
            return [];
        }

        return [...franchisesData.data].sort((a, b) => {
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
    }, [franchisesData.data, sortDescriptor]);

    const totalPages = Math.ceil(sortedItems.length / itemsPerPage) || 1;

    const paginatedItems = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        return sortedItems.slice(start, end);
    }, [sortedItems, currentPage, itemsPerPage]);

    const handleResViewModal = async (franchise: Franchise) => {
        setSelectedFranchiseForResp(franchise);
        setIsViewModalOpen(true);
        setIsLoadingResp(true);
        setRespData({ mainAnalystId: '', backupAnalystId: '' });
        
        try {
            const token = getAuthToken();
            const headers = { 'Authorization': `Bearer ${token}` };

            // Fetch Analysts
            const analystsRes = await fetch('/api/routes/analysts', { headers });
            if (analystsRes.ok) {
                const analystsJson = await analystsRes.json();
                if (analystsJson.success) setAnalysts(analystsJson.data);
            }

            // Fetch current responsibilities
            const respRes = await fetch(`/api/routes/franchises/${franchise.id}/responsibilities`, { headers });
            if (respRes.ok) {
                const respJson = await respRes.json();
                if (respJson.success && respJson.data && respJson.data.length > 0) {
                    const current = respJson.data[0]; 
                    setRespData({
                        mainAnalystId: current.mainAnalystId || '',
                        backupAnalystId: current.backupAnalystId || ''
                    });
                }
            }
        } catch (e) {
            console.error("Failed to load responsibilities data", e);
        } finally {
            setIsLoadingResp(false);
        }
    };

    return (
        <>
            <TableCard.Root>
                <TableCard.Header
                    title="Franquias"
                    badge={`${sortedItems.length} registros`}
                    contentTrailing={
                        <div className="flex items-center gap-3 absolute top-5 right-4 md:right-6">
                            <Button
                                onClick={() => setIsCreating(true)}
                                size="sm"
                                color="primary"
                                iconLeading={Plus}
                            >
                                Adicionar Franquia
                            </Button>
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
                <Table aria-label="Franchises" selectionMode="multiple" sortDescriptor={sortDescriptor} onSortChange={setSortDescriptor}>
                    <Table.Header className="bg-primary hover:bg-transparent">
                        <Table.Head id="id" label="ID" allowsSorting />
                        <Table.Head id="name" label="Nome" isRowHeader allowsSorting className="w-full" />
                        <Table.Head id="specialService" label="Special Service" allowsSorting />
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
                                                placeholder="Nome da Franquia"
                                            />
                                        </Table.Cell>
                                        <Table.Cell>
                                            <select
                                                className="border border-primary bg-primary px-2 py-1.5 text-sm rounded-md outline-none text-primary focus:ring-1"
                                                value={editData.specialService ? "true" : "false"}
                                                onChange={e => setEditData({ ...editData, specialService: e.target.value === "true" })}
                                            >
                                                <option value="true">Sim</option>
                                                <option value="false">Não</option>
                                            </select>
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
                                            <BadgeWithDot size="sm" color={item.specialService ? "success" : "gray"} type="modern">
                                                {item.specialService ? "Sim" : "Não"}
                                            </BadgeWithDot>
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
                                                <ButtonUtility onClick={() => router.push(`/dashboard/franchises/${item.id}`)} size="xs" color="tertiary" tooltip="Acessar Detalhes da Franquia" icon={ArrowRight} />
                                                <ButtonUtility onClick={() => handleResViewModal(item)} size="xs" color="tertiary" tooltip="Visualizar Responsáveis" icon={InfoIcon} />
                                                <ButtonUtility onClick={() => handleOpenRespModal(item)} size="xs" color="tertiary" tooltip="Adicionar/Editar Responsáveis" icon={PersonStandingIcon} />
                                                <ButtonUtility onClick={() => handleEditClick(item)} size="xs" color="tertiary" tooltip="Editar Loja" icon={Edit01} />
                                                <ButtonUtility onClick={() => handleDeleteClick(item)} size="xs" color="tertiary" tooltip="Excluir Loja" icon={Trash01} />
                                            </div>
                                        </Table.Cell>
                                    </>
                                )}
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

            {/* Modal de Exclusão Simples */}
            {deletingId !== null && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-primary p-6 rounded-xl shadow-xl border border-secondary max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
                        <h3 className="text-lg font-semibold text-primary mb-2">Confirmar Exclusão</h3>
                        <p className="text-sm text-secondary mb-5 leading-relaxed">
                            Para excluir, digite o nome exato <strong>{franchisesData.data.find(a => a.id === deletingId)?.name}</strong> abaixo:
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
                                onClick={() => handleConfirmDelete(deletingId, franchisesData.data.find(a => a.id === deletingId)?.name || "")}
                                disabled={isDeleting || deleteConfirmName !== franchisesData.data.find(a => a.id === deletingId)?.name}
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
                        <h3 className="text-lg font-semibold text-primary mb-5">Adicionar Franquia</h3>

                        <div className="flex flex-col gap-4 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-secondary mb-1">Nome</label>
                                <input
                                    autoFocus
                                    type="text"
                                    value={createData.name}
                                    onChange={e => setCreateData(prev => ({ ...prev, name: e.target.value }))}
                                    className="w-full border border-primary bg-primary px-3 py-2 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid outline-none transition-all shadow-sm"
                                    placeholder="Nome da Loja/Franquia"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-secondary mb-1">Special Service</label>
                                <select
                                    value={createData.specialService ? "true" : "false"}
                                    onChange={e => setCreateData(prev => ({ ...prev, specialService: e.target.value === "true" }))}
                                    className="w-full border border-primary bg-primary px-3 py-2 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid outline-none transition-all shadow-sm"
                                >
                                    <option value="false">Não</option>
                                    <option value="true">Sim</option>
                                </select>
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
                                onClick={handleCreateFranchise}
                                disabled={isSavingNew || !createData.name}
                                className="px-4 py-2 bg-brand-solid text-primary_on-brand rounded-lg hover:bg-brand-solid_hover shadow-sm text-sm font-medium transition-colors disabled:opacity-50"
                            >
                                {isSavingNew ? "Criando..." : "Confirmar"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal de Responsabilidades */}
            {isRespModalOpen && selectedFranchiseForResp && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-primary p-6 rounded-xl shadow-xl border border-secondary max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
                        <h3 className="text-lg font-semibold text-primary mb-2">Responsáveis pela Loja</h3>
                        <p className="text-sm text-secondary mb-5 leading-relaxed">
                            Defina os analistas encarregados pela franquia <strong>{selectedFranchiseForResp.name}</strong>.
                        </p>

                        {isLoadingResp ? (
                            <div className="flex justify-center items-center py-8">
                                <RefreshCw01 className="w-6 h-6 text-brand-solid animate-spin" />
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4 mb-6">
                                <div>
                                    <label className="block text-sm font-medium text-secondary mb-1">Analista Principal <span className="text-error-primary">*</span></label>
                                    <select
                                        value={respData.mainAnalystId}
                                        onChange={e => setRespData(prev => ({ ...prev, mainAnalystId: e.target.value ? Number(e.target.value) : '' }))}
                                        className="w-full border border-primary bg-primary px-3 py-2 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid outline-none transition-all shadow-sm"
                                    >
                                        <option value="" disabled>Selecione um analista...</option>
                                        {analysts.map(a => (
                                            <option key={a.id} value={a.id}>{a.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-secondary mb-1">Analista Backup (Opcional)</label>
                                    <select
                                        value={respData.backupAnalystId}
                                        onChange={e => setRespData(prev => ({ ...prev, backupAnalystId: e.target.value ? Number(e.target.value) : '' }))}
                                        className="w-full border border-primary bg-primary px-3 py-2 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid outline-none transition-all shadow-sm"
                                    >
                                        <option value="">Nenhum (Vazio)</option>
                                        {analysts.map(a => (
                                            <option key={a.id} value={a.id}>{a.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        )}

                        <div className="flex justify-end gap-3 w-full">
                            <button
                                onClick={() => setIsRespModalOpen(false)}
                                disabled={isSavingResp}
                                className="px-4 py-2 border border-primary bg-primary text-secondary rounded-lg hover:bg-secondary text-sm font-medium transition-colors disabled:opacity-50"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={handleSaveResp}
                                disabled={isSavingResp || isLoadingResp || !respData.mainAnalystId}
                                className="px-4 py-2 bg-brand-solid text-primary_on-brand rounded-lg hover:bg-brand-solid_hover shadow-sm text-sm font-medium transition-colors disabled:opacity-50"
                            >
                                {isSavingResp ? "Vinculando..." : "Salvar Responsáveis"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal de View Responsabilidades */}
            {isViewModalOpen && selectedFranchiseForResp && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-primary p-6 rounded-xl shadow-xl border border-secondary max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
                        <h3 className="text-lg font-semibold text-primary mb-2">Quem cuida dessa Loja?</h3>
                        <p className="text-sm text-secondary mb-5 leading-relaxed">
                            Resumo dos analistas atrelados à franquia <strong>{selectedFranchiseForResp.name}</strong>.
                        </p>

                        {isLoadingResp ? (
                            <div className="flex justify-center items-center py-8">
                                <RefreshCw01 className="w-6 h-6 text-brand-solid animate-spin" />
                            </div>
                        ) : (
                            <div className="flex flex-col gap-5 mb-6">
                                <div className="bg-secondary p-3 rounded-md border border-secondary shadow-sm">
                                    <label className="block text-xs font-semibold text-tertiary mb-1 uppercase tracking-wider">Analista Principal</label>
                                    <p className="text-sm font-medium text-primary">
                                        {respData.mainAnalystId 
                                            ? analysts.find(a => a.id === respData.mainAnalystId)?.name || 'Analista desconhecido'
                                            : <span className="text-error-primary italic font-normal">Não atribuído</span>}
                                    </p>
                                </div>
                                <div className="bg-secondary p-3 rounded-md border border-secondary shadow-sm">
                                    <label className="block text-xs font-semibold text-tertiary mb-1 uppercase tracking-wider">Analista Backup (Suporte)</label>
                                    <p className="text-sm font-medium text-primary">
                                        {respData.backupAnalystId 
                                            ? analysts.find(a => a.id === respData.backupAnalystId)?.name || 'Analista desconhecido'
                                            : <span className="text-tertiary italic font-normal">Nenhum backup designado</span>}
                                    </p>
                                </div>
                            </div>
                        )}

                        <div className="flex justify-end w-full">
                            <button
                                onClick={() => setIsViewModalOpen(false)}
                                className="px-4 py-2 bg-brand-solid text-primary_on-brand rounded-lg hover:bg-brand-solid_hover shadow-sm text-sm font-medium transition-colors"
                            >
                                Fechar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
