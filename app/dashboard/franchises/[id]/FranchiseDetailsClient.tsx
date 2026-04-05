"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Blocks, Settings, UserPlus, Info } from "lucide-react";
import { Button } from "@/components/base/buttons/button";
import { EntityDetailModal } from "@/components/application/modal/entityDetailModal";
import { Edit01, Trash01, XClose } from "@untitledui/icons";
import { TableRules } from "@/components/application/table/tableRules";
import { TableCustomizations } from "@/components/application/table/tableCustomizations";
import { TableIntegrations } from "@/components/application/table/tableIntegrations";

export default function FranchiseDetailsClient({
  id,
  initialFranchiseData,
  initialIntegrationsData,
  initialCustomizationsData,
  initialRulesData,
  initialContactsData
}: any) {
  const router = useRouter();
  const franchise = initialFranchiseData.data;

  // Local state mapped from Server Data
  const [integrations] = useState(initialIntegrationsData.data || []);
  const [customizations] = useState(initialCustomizationsData.data || []);
  const [rules] = useState(initialRulesData.data || []);
  const [notes, setNotes] = useState(franchise.notes || []);
  const [newNoteContent, setNewNoteContent] = useState('');
  const [isSubmittingNote, setIsSubmittingNote] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);
  const [editNoteContent, setEditNoteContent] = useState('');
  const [isUpdatingNote, setIsUpdatingNote] = useState(false);
  const [isDeletingNote, setIsDeletingNote] = useState<number | null>(null);

  // Contacts States
  const [contacts, setContacts] = useState(franchise.contacts || []);
  const [isAddingContact, setIsAddingContact] = useState(false);
  const [editingContactId, setEditingContactId] = useState<number | null>(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', isMainContact: false, active: true });
  const [isSavingContact, setIsSavingContact] = useState(false);

  // Analysts Assignment States
  const [isAssigningAnalysts, setIsAssigningAnalysts] = useState(false);
  const [analystsList, setAnalystsList] = useState<{ id: number, name: string }[]>([]);
  const [selectedMainAnalyst, setSelectedMainAnalyst] = useState<number | ''>('');
  const [selectedBackupAnalyst, setSelectedBackupAnalyst] = useState<number | ''>('');
  const [isSavingAssignment, setIsSavingAssignment] = useState(false);

  // Auth Token Extractor (Client Side)
  const getAuthToken = () => {
    const match = document.cookie.match(new RegExp('(^| )token=([^;]+)'));
    return match ? decodeURIComponent(match[2]) : '';
  };

  // Assign Analysts Effects & Handlers
  useEffect(() => {
    if (isAssigningAnalysts && analystsList.length === 0) {
      const token = getAuthToken();
      fetch('/api/routes/analysts', { headers: { Authorization: `Bearer ${token}` } })
        .then(r => r.json())
        .then(res => {
          if (res.success) setAnalystsList(res.data);
        });
    }
  }, [isAssigningAnalysts]);

  const handleAssignAnalysts = async () => {
    if (!selectedMainAnalyst) return;
    setIsSavingAssignment(true);
    try {
      const token = getAuthToken();
      const res = await fetch(`/api/routes/franchises/${id}/responsibilities`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          mainAnalystId: typeof selectedMainAnalyst === 'number' ? selectedMainAnalyst : parseInt(selectedMainAnalyst, 10),
          backupAnalystId: selectedBackupAnalyst ? (typeof selectedBackupAnalyst === 'number' ? selectedBackupAnalyst : parseInt(selectedBackupAnalyst as string, 10)) : undefined
        })
      });
      const data = await res.json();
      if (data.success) {
        setIsAssigningAnalysts(false);
        router.refresh(); // Refresh server data
      } else {
        alert("Erro ao atribuir: " + data.error);
      }
    } catch (e) {
      alert("Erro ao atribuir analistas.");
    } finally {
      setIsSavingAssignment(false);
    }
  };

  const handleSaveContact = async () => {
    if (!contactForm.name) return;
    setIsSavingContact(true);
    try {
      const token = getAuthToken();
      const method = editingContactId ? 'PUT' : 'POST';
      const url = editingContactId
        ? `/api/routes/franchises/${id}/contacts/${editingContactId}`
        : `/api/routes/franchises/${id}/contacts`;

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(contactForm)
      });
      const data = await res.json();
      if (data.success) {
        if (editingContactId) {
          setContacts((prev: any) => prev.map((c: any) => c.id === editingContactId ? data.data : c));
        } else {
          setContacts((prev: any) => [...prev, data.data]);
        }
        setIsAddingContact(false);
        setEditingContactId(null);
        setContactForm({ name: '', email: '', phone: '', isMainContact: false, active: true });
      } else {
        alert("Erro ao salvar contato: " + data.error);
      }
    } catch (e) {
      alert("Erro ao salvar contato.");
    } finally {
      setIsSavingContact(false);
    }
  };

  const handleDeleteContact = async (contactId: number) => {
    if (!confirm("Tem certeza que deseja excluir?")) return;
    try {
      const token = getAuthToken();
      const res = await fetch(`/api/routes/franchises/${id}/contacts/${contactId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setContacts((prev: any) => prev.filter((c: any) => c.id !== contactId));
      } else {
        alert("Erro ao excluir contato: " + data.error);
      }
    } catch (e) {
      alert("Erro ao excluir contato.");
    }
  };

  const handleCreateNote = async () => {
    if (!newNoteContent.trim()) return;
    setIsSubmittingNote(true);
    try {
      const token = getAuthToken();
      const response = await fetch(`/api/routes/franchises/${id}/notes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ content: newNoteContent.trim() })
      });

      const result = await response.json();
      if (result.success) {
        setNotes((prev: any) => [result.data, ...prev]);
        setNewNoteContent('');
      } else {
        console.error("Failed to create note:", result.error);
        alert("Erro ao criar observação: " + result.error);
      }
    } catch (error) {
      console.error("Error creating note:", error);
      alert("Erro ao criar observação");
    } finally {
      setIsSubmittingNote(false);
    }
  };

  const handleUpdateNote = async (noteId: number) => {
    if (!editNoteContent.trim()) return;
    setIsUpdatingNote(true);
    try {
      const token = getAuthToken();
      const response = await fetch(`/api/routes/franchises/${id}/notes/${noteId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ content: editNoteContent.trim() })
      });

      const result = await response.json();
      if (result.success) {
        setNotes((prev: any) => prev.map((n: any) => n.id === noteId ? result.data : n));
        setEditingNoteId(null);
        setEditNoteContent('');
      } else {
        alert("Erro ao atualizar observação: " + result.error);
      }
    } catch (error) {
      alert("Erro ao atualizar observação");
    } finally {
      setIsUpdatingNote(false);
    }
  };

  const handleDeleteNote = async (noteId: number) => {
    if (!confirm("Tem certeza que deseja excluir esta observação?")) return;

    setIsDeletingNote(noteId);
    try {
      const token = getAuthToken();
      const response = await fetch(`/api/routes/franchises/${id}/notes/${noteId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const result = await response.json();
      if (result.success) {
        setNotes((prev: any) => prev.filter((n: any) => n.id !== noteId));
      } else {
        alert("Erro ao excluir observação: " + result.error);
      }
    } catch (error) {
      alert("Erro ao excluir observação");
    } finally {
      setIsDeletingNote(null);
    }
  };

  const [activeTab, setActiveTab] = useState<'overview' | 'integrations' | 'customizations' | 'rules'>('overview');

  // Modal State
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    icon?: any;
    data: any;
  }>({ isOpen: false, title: '', data: { id: 0, status: false, sections: [] } });

  const closeDetails = () => setModalState(prev => ({ ...prev, isOpen: false }));

  const openIntegrationDetails = (item: any) => {
    setModalState({
      isOpen: true,
      title: "Detalhes da Integração",
      icon: Blocks,
      data: {
        id: item.integrationId,
        status: item.active,
        sections: [
          { label: "Nome da Integração", value: item.integrationName },
          { label: "Sistemas", value: franchise.name },
          { label: "Data de Criação", value: new Date(item.activatedAt).toLocaleDateString() }
        ]
      }
    });
  };

  const openCustomizationDetails = (item: any) => {
    setModalState({
      isOpen: true,
      title: "Detalhes da Customização",
      icon: Settings,
      data: {
        id: item.customizationId,
        status: item.active,
        sections: [
          { label: "Nome", value: item.customizationName },
          { label: "Data de Criação", value: new Date(item.activatedAt).toLocaleDateString() }
        ]
      }
    });
  };

  const openRuleDetails = (item: any) => {
    setModalState({
      isOpen: true,
      title: "Detalhes da Regra de Negócio",
      icon: UserPlus,
      data: {
        id: item.ruleId,
        status: item.active,
        sections: [
          { label: "Nome", value: item.ruleTitle },
          { label: "Data de Criação", value: new Date(item.activatedAt).toLocaleDateString() }
        ]
      }
    });
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-300 relative w-full">
      {/* Header Container */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/dashboard/franchises')}
            className="p-1.5 rounded-md hover:bg-secondary text-tertiary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-primary">{franchise.name}</h1>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-4 py-2 border border-primary text-secondary rounded-lg hover:bg-secondary text-sm font-medium flex items-center gap-2 transition-colors">
            <Edit01 className="w-4 h-4" />
            Editar
          </button>
          <button className="px-4 py-2 bg-error-primary text-white rounded-lg hover:bg-error-primary_hover text-sm font-medium transition-colors">
            Desativar Franquia
          </button>
        </div>
      </div>

      {/* Info Boxes */}
      <div className="grid grid-cols-1 lg:grid-cols-15 gap-6 mb-8">
        {/* Box 1 */}
        <div className="lg:col-span-5 bg-primary border border-secondary p-5 rounded-xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-bold text-primary">{franchise.id}</span>
          </div>
          <div className="flex justify-between items-center text-sm mb-2">
            <span className="text-secondary">Data de Criação</span>
            <span className="text-primary font-medium">{new Date(franchise.createdAt).toLocaleDateString()}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-secondary">Special Service</span>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${franchise.specialService ? 'bg-success-secondary text-success-primary' : 'bg-secondary text-secondary'}`}>
              {franchise.specialService ? 'Sim' : 'Não'}
            </span>
          </div>
        </div>

        {/* Box 2 */}
        <div className="lg:col-span-5 bg-primary border border-secondary p-5 rounded-xl shadow-sm flex flex-col justify-center">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm font-semibold text-primary">Quem cuida dessa Loja?</h3>
            {!isAssigningAnalysts && (
              <Button size="xs" color="primary" onClick={() => setIsAssigningAnalysts(true)}>Atribuir</Button>
            )}
          </div>

          {isAssigningAnalysts ? (
            <div className="flex flex-col gap-3 mt-1 animate-in fade-in">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-secondary">Ponto Focal</label>
                <select
                  value={selectedMainAnalyst}
                  onChange={e => setSelectedMainAnalyst(Number(e.target.value))}
                  className="w-full text-xs p-2 border border-secondary rounded-md bg-secondary text-primary outline-none focus:border-brand-solid"
                >
                  <option value="" disabled>Selecione...</option>
                  {analystsList.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-secondary">Backup</label>
                <select
                  value={selectedBackupAnalyst}
                  onChange={e => setSelectedBackupAnalyst(Number(e.target.value))}
                  className="w-full text-xs p-2 border border-secondary rounded-md bg-secondary text-primary outline-none focus:border-brand-solid"
                >
                  <option value="">Nenhum (Opcional)</option>
                  {analystsList.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                </select>
              </div>
              <div className="flex gap-2 justify-end mt-2">
                <Button size="xs" color="tertiary" onClick={() => setIsAssigningAnalysts(false)} disabled={isSavingAssignment}>Cancelar</Button>
                <Button size="xs" color="primary" onClick={handleAssignAnalysts} disabled={!selectedMainAnalyst || isSavingAssignment}>
                  {isSavingAssignment ? 'Salvando...' : 'Salvar'}
                </Button>
              </div>
            </div>
          ) : (
            <>
              <p className="text-xs text-secondary mb-4 leading-relaxed">
                Resumo dos analistas atrelados à franquia <strong>{franchise.name}</strong>.
              </p>
              <div className="flex flex-col gap-3">
                <div className="bg-secondary p-2.5 rounded-md border border-secondary shadow-sm">
                  <label className="block text-[10px] font-semibold text-tertiary mb-1 uppercase tracking-wider">Analista Principal</label>
                  <p className="text-sm font-medium text-primary">
                    {franchise.responsibilities?.[0]?.mainAnalyst?.name ||
                      <span className="text-error-primary italic font-normal text-xs">Não atribuído</span>}
                  </p>
                </div>
                <div className="bg-secondary p-2.5 rounded-md border border-secondary shadow-sm">
                  <label className="block text-[10px] font-semibold text-tertiary mb-1 uppercase tracking-wider">Analista Backup (Suporte)</label>
                  <p className="text-sm font-medium text-primary">
                    {franchise.responsibilities?.[0]?.backupAnalyst?.name ||
                      <span className="text-tertiary italic font-normal text-xs">Nenhum backup designado</span>}
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Box 3 - contatos da loja */}
        <div className="lg:col-span-5 bg-primary border border-secondary p-5 rounded-xl shadow-sm flex flex-col justify-center relative">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm font-semibold text-primary">Contatos da Franquia</h3>
            {!isAddingContact && editingContactId === null && (
              <Button size="xs" color="primary" onClick={() => {
                setContactForm({ name: '', email: '', phone: '', isMainContact: false, active: true });
                setIsAddingContact(true);
              }}>Adicionar</Button>
            )}
          </div>

          <p className="text-xs text-secondary mb-4 leading-relaxed">
            Pessoas de contato na franquia <strong>{franchise.name}</strong>.
          </p>

          {(isAddingContact || editingContactId !== null) && (
            <div className="flex flex-col gap-3 mb-4 p-3 bg-secondary border border-secondary rounded-lg animate-in fade-in">
              <input
                type="text"
                placeholder="Nome *"
                value={contactForm.name}
                onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                className="w-full text-xs p-2 border border-secondary rounded-md bg-primary text-primary outline-none focus:border-brand-solid"
              />
              <input
                type="email"
                placeholder="Email (opcional)"
                value={contactForm.email}
                onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                className="w-full text-xs p-2 border border-secondary rounded-md bg-primary text-primary outline-none focus:border-brand-solid"
              />
              <input
                type="text"
                placeholder="Telefone (opcional)"
                value={contactForm.phone}
                onChange={e => setContactForm({ ...contactForm, phone: e.target.value })}
                className="w-full text-xs p-2 border border-secondary rounded-md bg-primary text-primary outline-none focus:border-brand-solid"
              />
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isMainContact"
                  checked={contactForm.isMainContact}
                  onChange={e => setContactForm({ ...contactForm, isMainContact: e.target.checked })}
                  className="rounded border-secondary text-brand-solid focus:ring-brand-solid"
                />
                <label htmlFor="isMainContact" className="text-xs text-secondary">Contato Principal</label>
              </div>
              <div className="flex gap-2 justify-end mt-1">
                <Button size="xs" color="primary" onClick={() => {
                  setIsAddingContact(false);
                  setEditingContactId(null);
                }} disabled={isSavingContact}>Cancelar</Button>
                <Button size="xs" color="primary" onClick={handleSaveContact} disabled={!contactForm.name || isSavingContact}>
                  {isSavingContact ? 'Salvando...' : 'Salvar'}
                </Button>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-3 max-h-[300px] overflow-y-auto pr-1">
            {contacts.length === 0 && !isAddingContact && (
              <div className="text-xs text-tertiary text-center py-4 italic">Nenhum contato adicionado.</div>
            )}
            {contacts.map((c: any) => (
              <div key={c.id} className={`bg-secondary p-2.5 rounded-md border ${c.isMainContact ? 'border-brand-solid shadow-sm' : 'border-secondary'} transition-all flex flex-col`}>
                <div className="flex justify-between items-start mb-1">
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-medium text-primary">{c.name}</p>
                    {c.isMainContact && <span className="bg-brand-super_light text-brand-solid text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">Principal</span>}
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => {
                      setContactForm({ name: c.name, email: c.email || '', phone: c.phone || '', isMainContact: c.isMainContact, active: c.active });
                      setEditingContactId(c.id);
                      setIsAddingContact(false);
                    }} className="text-tertiary hover:text-primary transition-colors"><Edit01 className="w-3.5 h-3.5" /></button>
                    <button onClick={() => handleDeleteContact(c.id)} className="text-tertiary hover:text-error-primary transition-colors"><Trash01 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
                {c.email && <p className="text-[11px] text-secondary">{c.email}</p>}
                {c.phone && <p className="text-[11px] text-secondary">{c.phone}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navegação por Abas */}
      <div className="border-b border-secondary mb-6">
        <nav className="flex gap-6">
          <button
            className={`pb-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'overview' ? 'border-brand-solid text-brand-solid' : 'border-transparent text-secondary hover:text-primary'}`}
            onClick={() => setActiveTab('overview')}
          >
            Visão Geral
          </button>
          <button
            className={`pb-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'integrations' ? 'border-brand-solid text-brand-solid' : 'border-transparent text-secondary hover:text-primary'}`}
            onClick={() => setActiveTab('integrations')}
          >
            Integrações
          </button>
          <button
            className={`pb-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'customizations' ? 'border-brand-solid text-brand-solid' : 'border-transparent text-secondary hover:text-primary'}`}
            onClick={() => setActiveTab('customizations')}
          >
            Customizações
          </button>
          <button
            className={`pb-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'rules' ? 'border-brand-solid text-brand-solid' : 'border-transparent text-secondary hover:text-primary'}`}
            onClick={() => setActiveTab('rules')}
          >
            Regras de Negócio
          </button>
        </nav>
      </div>

      {/* Conteúdo Aba - Visão Geral */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12">
          {/* Notes Lane (Left Col) */}
          <div className="lg:col-span-4 bg-primary border border-secondary rounded-xl shadow-sm p-5 flex flex-col h-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-semibold text-primary">Observações</h3>
              <span className="bg-secondary text-secondary text-xs px-2 py-0.5 rounded-full font-medium">{notes.length} registros</span>
            </div>

            <div className="mb-4">
              <textarea
                value={newNoteContent}
                onChange={(e) => setNewNoteContent(e.target.value)}
                disabled={isSubmittingNote}
                className="w-full px-3 py-2 bg-secondary border border-secondary text-primary rounded-lg text-sm resize-none focus:outline-none focus:ring-1 focus:ring-brand-solid disabled:opacity-50"
                placeholder="Digite uma observação..."
                rows={3}
              ></textarea>
              <div className="flex justify-end mt-2">
                <Button
                  size="sm"
                  color="primary"
                  onClick={handleCreateNote}
                  disabled={isSubmittingNote || !newNoteContent.trim()}
                >
                  {isSubmittingNote ? 'Salvando...' : 'Salvar Observação'}
                </Button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {notes.length === 0 ? (
                <div className="text-sm text-tertiary text-center py-6 italic">Nenhuma observação registrada.</div>
              ) : (
                notes.map((note: any) => {
                  const authorName = note.authorName || 'Desconhecido';
                  const initials = authorName.substring(0, 2).toUpperCase();
                  return (
                    <div key={note.id} className="bg-secondary border border-secondary p-4 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary border border-secondary flex items-center justify-center text-xs font-medium text-brand-solid uppercase">
                            {initials}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-primary">{authorName}</p>
                            <p className="text-xs text-tertiary">{new Date(note.createdAt).toLocaleString('pt-BR')}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {editingNoteId === note.id ? (
                            <button
                              className="text-secondary hover:text-primary transition-colors disabled:opacity-50"
                              onClick={() => { setEditingNoteId(null); setEditNoteContent(''); }}
                              disabled={isUpdatingNote}
                              title="Cancelar Edição"
                            >
                              <XClose className="w-4 h-4" />
                            </button>
                          ) : (
                            <>
                              <button
                                className="text-secondary hover:text-primary transition-colors disabled:opacity-50"
                                onClick={() => { setEditingNoteId(note.id); setEditNoteContent(note.content); }}
                                disabled={isDeletingNote === note.id}
                                title="Editar"
                              >
                                <Edit01 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                className="text-secondary hover:text-error-primary transition-colors disabled:opacity-50"
                                onClick={() => handleDeleteNote(note.id)}
                                disabled={isDeletingNote === note.id}
                                title="Excluir"
                              >
                                <Trash01 className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                      {editingNoteId === note.id ? (
                        <div className="mt-2">
                          <textarea
                            value={editNoteContent}
                            onChange={(e) => setEditNoteContent(e.target.value)}
                            disabled={isUpdatingNote}
                            className="w-full px-3 py-2 bg-primary border border-secondary text-primary rounded-lg text-sm resize-none focus:outline-none focus:ring-1 focus:ring-brand-solid disabled:opacity-50"
                            rows={3}
                          />
                          <div className="flex justify-end mt-2">
                            <Button
                              size="sm"
                              color="primary"
                              onClick={() => handleUpdateNote(note.id)}
                              disabled={isUpdatingNote || !editNoteContent.trim() || editNoteContent === note.content}
                            >
                              {isUpdatingNote ? 'Salvando...' : 'Salvar Alterações'}
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-secondary leading-relaxed">{note.content}</p>
                      )}
                    </div>
                  )
                })
              )}
            </div>
          </div>

          {/* Linked Elements (Right Col) */}
          <div className="lg:col-span-8 flex flex-col gap-6">

            {/* Integrações */}
            <div className="bg-primary border border-secondary rounded-xl shadow-sm p-0">
              <div className="p-4 flex justify-between items-center border-b border-secondary">
                <div className="flex items-center gap-3">
                  <h3 className="text-base font-semibold text-primary">Integrações</h3>
                  <span className="bg-secondary text-secondary text-xs px-2 py-0.5 rounded-full font-medium">{integrations.length} registros</span>
                </div>
                <button className="text-xs font-medium border border-secondary rounded-md px-2 py-1 text-secondary hover:bg-secondary transition-colors inline-flex items-center">
                  <Plus className="w-3 h-3 mr-1" /> Adicionar Integração
                </button>
              </div>
              {integrations.length === 0 ? (
                <p className="text-sm text-tertiary p-4 italic text-center">Nenhuma integração vinculada.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-secondary text-tertiary uppercase text-[10px] font-semibold border-b border-secondary tracking-wider">
                      <tr>
                        <th className="px-4 py-3">Nome</th>
                        <th className="px-4 py-3">Ativa</th>
                        <th className="px-4 py-3">Ativação</th>
                        <th className="px-4 py-3 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-secondary text-primary">
                      {integrations.slice(0, 3).map((item: any) => (
                        <tr key={item.id} className="hover:bg-secondary/50">
                          <td className="px-4 py-3 font-medium">{item.integrationName}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${item.active ? 'bg-success-secondary border-success-secondary text-success-primary' : 'bg-secondary border-secondary text-secondary'}`}>
                              <div className={`w-1.5 h-1.5 rounded-full ${item.active ? 'bg-success-primary' : 'bg-error-primary'}`} />
                              {item.active ? 'Ativa' : 'Inativa'}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-secondary">{new Date(item.activatedAt).toLocaleDateString()}</td>
                          <td className="px-4 py-3 text-right">
                            <button onClick={() => openIntegrationDetails(item)} title="Ver Detalhes" className="p-1 hover:bg-secondary rounded text-secondary hover:text-primary transition-colors inline-block mr-1"><Info className="w-4 h-4" /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Customizações */}
            <div className="bg-primary border border-secondary rounded-xl shadow-sm p-0">
              <div className="p-4 flex justify-between items-center border-b border-secondary">
                <div className="flex items-center gap-3">
                  <h3 className="text-base font-semibold text-primary">Customizações</h3>
                  <span className="bg-secondary text-secondary text-xs px-2 py-0.5 rounded-full font-medium">{customizations.length} registros</span>
                </div>
                <button className="text-xs font-medium border border-secondary rounded-md px-2 py-1 text-secondary hover:bg-secondary transition-colors inline-flex items-center">
                  <Plus className="w-3 h-3 mr-1" /> Adicionar Customização
                </button>
              </div>
              {customizations.length === 0 ? (
                <p className="text-sm text-tertiary p-4 italic text-center">Nenhuma customização vinculada.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-secondary text-tertiary uppercase text-[10px] font-semibold border-b border-secondary tracking-wider">
                      <tr>
                        <th className="px-4 py-3">Nome</th>
                        <th className="px-4 py-3">Ativa</th>
                        <th className="px-4 py-3">Ativação</th>
                        <th className="px-4 py-3 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-secondary text-primary">
                      {customizations.slice(0, 3).map((item: any) => (
                        <tr key={item.id} className="hover:bg-secondary/50">
                          <td className="px-4 py-3 font-medium">{item.customizationName}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${item.active ? 'bg-success-secondary border-success-secondary text-success-primary' : 'bg-secondary border-secondary text-secondary'}`}>
                              <div className={`w-1.5 h-1.5 rounded-full ${item.active ? 'bg-success-primary' : 'bg-error-primary'}`} />
                              {item.active ? 'Ativa' : 'Inativa'}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-secondary">{new Date(item.activatedAt).toLocaleDateString()}</td>
                          <td className="px-4 py-3 text-right">
                            <button onClick={() => openCustomizationDetails(item)} title="Ver Detalhes" className="p-1 hover:bg-secondary rounded text-secondary hover:text-primary transition-colors inline-block mr-1"><Info className="w-4 h-4" /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Regras de Negócio */}
            <div className="bg-primary border border-secondary rounded-xl shadow-sm p-0">
              <div className="p-4 flex justify-between items-center border-b border-secondary">
                <div className="flex items-center gap-3">
                  <h3 className="text-base font-semibold text-primary">Regras de Negócio</h3>
                  <span className="bg-secondary text-secondary text-xs px-2 py-0.5 rounded-full font-medium">{rules.length} registros</span>
                </div>
                <button className="text-xs font-medium border border-secondary rounded-md px-2 py-1 text-secondary hover:bg-secondary transition-colors inline-flex items-center">
                  <Plus className="w-3 h-3 mr-1" /> Adicionar Regra
                </button>
              </div>
              {rules.length === 0 ? (
                <p className="text-sm text-tertiary p-4 italic text-center">Nenhuma regra vinculada.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-secondary text-tertiary uppercase text-[10px] font-semibold border-b border-secondary tracking-wider">
                      <tr>
                        <th className="px-4 py-3">Nome</th>
                        <th className="px-4 py-3">Ativa</th>
                        <th className="px-4 py-3">Ativação</th>
                        <th className="px-4 py-3 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-secondary text-primary">
                      {rules.slice(0, 3).map((item: any) => (
                        <tr key={item.id} className="hover:bg-secondary/50">
                          <td className="px-4 py-3 font-medium">{item.ruleTitle}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${item.active ? 'bg-success-secondary border-success-secondary text-success-primary' : 'bg-secondary border-secondary text-secondary'}`}>
                              <div className={`w-1.5 h-1.5 rounded-full ${item.active ? 'bg-success-primary' : 'bg-error-primary'}`} />
                              {item.active ? 'Ativa' : 'Inativa'}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-secondary">{new Date(item.activatedAt).toLocaleDateString()}</td>
                          <td className="px-4 py-3 text-right">
                            <button onClick={() => openRuleDetails(item)} title="Ver Detalhes" className="p-1 hover:bg-secondary rounded text-secondary hover:text-primary transition-colors inline-block mr-1"><Info className="w-4 h-4" /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* Outras tabs passariam a focar em full-size tables se selecionadas */}
      {activeTab == 'rules' && (
        <TableRules franchiseId={id} />
      )}
      {activeTab == 'customizations' && (
        <TableCustomizations franchiseId={id} />
      )}
      {activeTab == 'integrations' && (
        <TableIntegrations franchiseId={id} />
      )}

      {/* Global Details Modal */}
      <EntityDetailModal
        isOpen={modalState.isOpen}
        onClose={closeDetails}
        title={modalState.title}
        icon={modalState.icon}
        data={modalState.data}
      />
    </div>
  );
}
