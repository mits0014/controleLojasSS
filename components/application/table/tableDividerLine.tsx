'use client'

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Edit01, Trash01, RefreshCw01 } from "@untitledui/icons";
import type { SortDescriptor } from "react-aria-components";
import { PaginationPageMinimalCenter } from "@/components/application/pagination/pagination";
import { Table, TableCard } from "@/components/application/table/table";
import { BadgeWithDot } from "@/components/base/badges/badges";
import { ButtonUtility } from "@/components/base/buttons/button-utility";
import { Button } from "@/components/base/buttons/button";
import { DropdownIconSimple } from "@/components/base/dropdown/dropdown-icon-simple";
import { Plus } from "lucide-react";

export interface Analyst {
    id: number;
    name: string;
    email: string;
    active: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface AnalystsApiResponse {
    success: boolean;
    data: Analyst[];
}

const defaultAnalysts: AnalystsApiResponse = {
    success: true,
    data: []
};

interface TableProps {
    analystsData?: AnalystsApiResponse;
}

export const Table01DividerLineAnaliysts = ({ analystsData = defaultAnalysts }: TableProps) => {
    const router = useRouter();
    const itemsPerPage = 10;
    const [currentPage, setCurrentPage] = useState(1);

    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
        column: "name",
        direction: "ascending",
    });

    // Edit UI States
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editData, setEditData] = useState<{ name: string, email: string, active: boolean }>({ name: '', email: '', active: false });
    const [isSaving, setIsSaving] = useState(false);

    // Delete UI States
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [deleteConfirmName, setDeleteConfirmName] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    // Create UI States
    const [isCreating, setIsCreating] = useState(false);
    const [createData, setCreateData] = useState({ name: '', email: '', password: '', role: 'CONSULTA' });
    const [isSavingNew, setIsSavingNew] = useState(false);

    // Auth Token Extractor (Client Side)
    const getAuthToken = () => {
        const match = document.cookie.match(new RegExp('(^| )token=([^;]+)'));
        return match ? decodeURIComponent(match[2]) : '';
    };

    // Actions
    const handleRefresh = () => {
        router.refresh();
    };

    const handleCreateAnalyst = async () => {
        setIsSavingNew(true);
        try {
            const token = getAuthToken();
            const res = await fetch(`/api/routes/analysts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(createData)
            });
            if (res.ok) {
                setIsCreating(false);
                setCreateData({ name: '', email: '', password: '', role: 'CONSULTA' });
                router.refresh(); // Recarrega os dados originais trazendo o novo Analista
            } else {
                alert('Falha ao criar o analista. Verifique suas permissões.');
            }
        } catch (e) {
            alert('Erro inesperado ao criar.');
        } finally {
            setIsSavingNew(false);
        }
    };

    const handleEditClick = (item: Analyst) => {
        setEditingId(item.id);
        setEditData({ name: item.name, email: item.email, active: item.active });
    };

    const handleCancelEdit = () => {
        setEditingId(null);
    };

    const handleUpdate = async (id: number) => {
        setIsSaving(true);
        try {
            const token = getAuthToken();
            console.log(editData)
            const res = await fetch(`/api/routes/analysts/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },

                body: JSON.stringify(editData)
            });
            if (res.ok) {
                console.log(editData);
                setEditingId(null);
                router.refresh(); // Recarrega os dados originais trazendo as alterações salvadas
            } else {
                alert('Falha ao atualizar o analista. Verifique suas permissões.');
            }
        } catch (e) {
            alert('Erro inesperado ao atualizar.');
        } finally {
            setIsSaving(false);
        }
    };

    const handleDeleteClick = (item: Analyst) => {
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
            const res = await fetch(`/api/routes/analysts/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ active: false })
            });
            if (res.ok) {
                setDeletingId(null);
                router.refresh(); // Recarrega a tabela apos exclusao
            } else {
                alert('Falha ao excluir o analista.');
            }
        } catch (e) {
            alert('Erro inesperado ao excluir.');
        } finally {
            setIsDeleting(false);
        }
    };

    const sortedItems = useMemo(() => {
        // 1. TRAVA DE SEGURANÇA:
        // Verifica se analystsData.data existe E se é um Array válido
        if (!analystsData?.data || !Array.isArray(analystsData.data)) {
            return []; // Retorna uma lista vazia para a tabela não quebrar
        }

        return [...analystsData.data].sort((a, b) => {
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
    }, [analystsData.data, sortDescriptor]);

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
                    title="Analysts"
                    badge={`${sortedItems.length} analysts`}
                    contentTrailing={
                        <div className="flex items-center gap-3 absolute top-5 right-4 md:right-6">
                            <Button
                                onClick={() => setIsCreating(true)}
                                size="sm"
                                color="primary"
                                iconLeading={Plus}
                            >
                                Adicionar Analista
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
                <Table aria-label="Analysts" selectionMode="multiple" sortDescriptor={sortDescriptor} onSortChange={setSortDescriptor}>
                    <Table.Header className="bg-primary hover:bg-transparent">
                        <Table.Head id="id" label="ID" allowsSorting />
                        <Table.Head id="name" label="Name" isRowHeader allowsSorting className="w-full max-w-1/4" />
                        <Table.Head id="active" label="Status" allowsSorting />
                        <Table.Head id="createdAt" label="Created At" allowsSorting />
                        <Table.Head id="updatedAt" label="Updated At" allowsSorting className="md:hidden xl:table-cell" />
                        <Table.Head id="actions" />
                    </Table.Header>

                    <Table.Body items={paginatedItems} dependencies={[editingId, editData, isSaving]}>
                        {(item) => (
                            <Table.Row id={item.id} className="odd:bg-secondary">
                                {editingId === item.id ? (
                                    <>
                                        <Table.Cell>
                                            <div className="whitespace-nowrap">
                                                <p className="text-sm font-medium text-primary">{item.id}</p>
                                            </div>
                                        </Table.Cell>
                                        <Table.Cell>
                                            <div className="flex flex-col gap-2 min-w-[200px]">
                                                <input
                                                    className="w-full border border-primary bg-primary px-2 py-1.5 text-sm rounded-md focus:ring-1 focus:ring-brand-solid focus:border-brand-solid outline-none text-primary"
                                                    value={editData.name}
                                                    onChange={e => setEditData({ ...editData, name: e.target.value })}
                                                    placeholder="Nome"
                                                />
                                                <input
                                                    className="w-full border border-primary bg-primary px-2 py-1.5 text-xs text-tertiary rounded-md focus:ring-1 focus:ring-brand-solid outline-none"
                                                    value={editData.email}
                                                    onChange={e => setEditData({ ...editData, email: e.target.value })}
                                                    placeholder="Email"
                                                />
                                            </div>
                                        </Table.Cell>
                                        <Table.Cell>
                                            <select
                                                className="border border-primary bg-primary px-2 py-1.5 text-sm rounded-md outline-none text-primary focus:ring-1 focus:ring-brand-solid"
                                                value={editData.active ? "true" : "false"}
                                                onChange={e => setEditData({ ...editData, active: e.target.value === "true" })}
                                            >
                                                <option value="true">Active</option>
                                                <option value="false">Inactive</option>
                                            </select>
                                        </Table.Cell>
                                        <Table.Cell className="whitespace-nowrap text-secondary text-sm">
                                            {new Date(item.createdAt).toLocaleDateString()}
                                        </Table.Cell>
                                        <Table.Cell className="whitespace-nowrap md:hidden xl:table-cell text-secondary text-sm">
                                            {new Date(item.updatedAt).toLocaleDateString()}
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
                                            <div className="whitespace-nowrap">
                                                <p className="text-sm font-medium text-primary">{item.id}</p>
                                            </div>
                                        </Table.Cell>
                                        <Table.Cell>
                                            <div className="whitespace-nowrap">
                                                <p className="text-sm font-medium text-primary">{item.name}</p>
                                                <p className="text-xs text-tertiary">{item.email}</p>
                                            </div>
                                        </Table.Cell>
                                        <Table.Cell>
                                            <BadgeWithDot size="sm" color={item.active ? "success" : "gray"} type="modern">
                                                {item.active ? "Active" : "Inactive"}
                                            </BadgeWithDot>
                                        </Table.Cell>
                                        <Table.Cell className="whitespace-nowrap text-secondary text-sm">
                                            {new Date(item.createdAt).toLocaleDateString()}
                                        </Table.Cell>
                                        <Table.Cell className="whitespace-nowrap md:hidden xl:table-cell text-secondary text-sm">
                                            {new Date(item.updatedAt).toLocaleDateString()}
                                        </Table.Cell>
                                        <Table.Cell className="px-4">
                                            <div className="flex justify-end gap-0.5">
                                                <ButtonUtility onClick={() => handleDeleteClick(item)} size="xs" color="tertiary" tooltip="Delete" icon={Trash01} />
                                                <ButtonUtility onClick={() => handleEditClick(item)} size="xs" color="tertiary" tooltip="Edit" icon={Edit01} />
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

            {/* Modal de Exclusão Simples com Portal Simulation */}
            {deletingId !== null && (
                <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-primary p-6 rounded-xl shadow-xl border border-secondary max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
                        <h3 className="text-lg font-semibold text-primary mb-2">Confirmar Exclusão</h3>
                        <p className="text-sm text-secondary mb-5 leading-relaxed">
                            Para excluir permanentemente, digite o nome exato <strong>{analystsData.data.find(a => a.id === deletingId)?.name}</strong> abaixo:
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
                                onClick={() => handleConfirmDelete(deletingId, analystsData.data.find(a => a.id === deletingId)?.name || "")}
                                disabled={isDeleting || deleteConfirmName !== analystsData.data.find(a => a.id === deletingId)?.name}
                                className="px-4 py-2 bg-error-primary text-white rounded-lg hover:bg-error-primary_hover shadow-sm text-sm font-medium transition-colors disabled:opacity-50"
                            >
                                {isDeleting ? "Excluindo..." : "Confirmar Exclusão"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal de Criação */}
            {isCreating && (
                <div className="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-primary p-6 rounded-xl shadow-xl border border-secondary max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
                        <h3 className="text-lg font-semibold text-primary mb-5">Adicionar Novo Analista</h3>

                        <div className="flex flex-col gap-4 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-secondary mb-1">Nome</label>
                                <input
                                    autoFocus
                                    type="text"
                                    value={createData.name}
                                    onChange={e => setCreateData(prev => ({ ...prev, name: e.target.value }))}
                                    className="w-full border border-primary bg-primary px-3 py-2 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid focus:border-brand-solid outline-none transition-all shadow-sm"
                                    placeholder="João da Silva"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-secondary mb-1">E-mail</label>
                                <input
                                    type="email"
                                    value={createData.email}
                                    onChange={e => setCreateData(prev => ({ ...prev, email: e.target.value }))}
                                    className="w-full border border-primary bg-primary px-3 py-2 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid focus:border-brand-solid outline-none transition-all shadow-sm"
                                    placeholder="joao@empresa.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-secondary mb-1">Senha Primária</label>
                                <input
                                    type="password"
                                    value={createData.password}
                                    onChange={e => setCreateData(prev => ({ ...prev, password: e.target.value }))}
                                    className="w-full border border-primary bg-primary px-3 py-2 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid focus:border-brand-solid outline-none transition-all shadow-sm"
                                    placeholder="******"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-secondary mb-1">Cargo (Role)</label>
                                <select
                                    value={createData.role}
                                    onChange={e => setCreateData(prev => ({ ...prev, role: e.target.value }))}
                                    className="w-full border border-primary bg-primary px-3 py-2 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid focus:border-brand-solid outline-none transition-all shadow-sm"
                                >
                                    <option value="CONSULTA">Consulta (Leitura)</option>
                                    <option value="ADMIN">Administrador</option>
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
                                onClick={handleCreateAnalyst}
                                disabled={isSavingNew || !createData.name || !createData.email || !createData.password}
                                className="px-4 py-2 bg-brand-solid text-primary_on-brand rounded-lg hover:bg-brand-solid_hover shadow-sm text-sm font-medium transition-colors disabled:opacity-50"
                            >
                                {isSavingNew ? "Criando..." : "Confirmar"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

