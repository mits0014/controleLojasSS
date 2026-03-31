'use client'

import React, { useState, useEffect } from 'react';
import { SearchSm, UploadCloud02, XClose, Check } from '@untitledui/icons';
import { createClient } from "@supabase/supabase-js";
import { Button } from '@/components/base/buttons/button';

export interface DocumentFile {
  id: number;
  nameFile: string;
  filePath: string;
  version: number;
  uploadedAt?: string;
}

interface DocumentPickerProps {
  selectedIds: number[];
  onChange: (ids: number[]) => void;
  initialDocs?: DocumentFile[]; // Usado para popular a interface visual inicialmente
}

export const DocumentPicker = ({ selectedIds, onChange, initialDocs = [] }: DocumentPickerProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<DocumentFile[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  
  // Lista dos documentos selecionados visivelmente anexada a este seletor
  const [selectedDocs, setSelectedDocs] = useState<DocumentFile[]>(initialDocs);

  // Upload Modal states
  const [isUploading, setIsUploading] = useState(false);
  const [uploadFileSelected, setUploadFileSelected] = useState<File | null>(null);
  const [uploadFileName, setUploadFileName] = useState("");
  const [uploadFileVersion, setUploadFileVersion] = useState("1.0");
  const [isSubmittingUpload, setIsSubmittingUpload] = useState(false);

  const getAuthToken = () => {
    const match = document.cookie.match(new RegExp('(^| )token=([^;]+)'));
    return match ? decodeURIComponent(match[2]) : '';
  };

  // 1. Debounced Search API (Unaccent nativo do Postgres via Backend)
  useEffect(() => {
    const fetchSearch = async () => {
      if (!searchTerm.trim()) {
        setSearchResults([]);
        return;
      }
      setIsSearching(true);
      try {
        const token = getAuthToken();
        const res = await fetch(`/api/routes/documents?name=${encodeURIComponent(searchTerm)}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const json = await res.json();
          setSearchResults(json.data || []);
        }
      } catch (e) {
        console.error("Search failed:", e);
      } finally {
        setIsSearching(false);
      }
    };

    const delayDebounceFn = setTimeout(fetchSearch, 400);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  // Sincroniza props.initialDocs com selectedDocs APENAS na montagem (caso edit)
  useEffect(() => {
    if (initialDocs.length > 0 && selectedDocs.length === 0) {
      setSelectedDocs(initialDocs);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleSelection = (doc: DocumentFile) => {
    const isSelected = selectedIds.includes(doc.id);
    let newSelected;
    if (isSelected) {
      newSelected = selectedDocs.filter(d => d.id !== doc.id);
    } else {
      newSelected = [...selectedDocs, doc];
    }
    setSelectedDocs(newSelected);
    onChange(newSelected.map(d => d.id));
  };

  const removeDoc = (id: number) => {
    const newSelected = selectedDocs.filter(d => d.id !== id);
    setSelectedDocs(newSelected);
    onChange(newSelected.map(d => d.id));
  };

  // Upload Engine copiado da TableFiles
  const handleConfirmUpload = async () => {
    if (!uploadFileSelected) return;
    setIsSubmittingUpload(true);

    try {
      const token = getAuthToken();
      const safeFileName = encodeURIComponent((uploadFileName || uploadFileSelected.name).replace(/\s+/g, "_"));
      const filePath = `uploads/${Date.now()}_${safeFileName}`;

      const signRes = await fetch(`/api/routes/documents/file`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ path: filePath })
      });

      if (!signRes.ok) throw new Error("Erro na comunicação com a API (Signed URL)");
      const signData = await signRes.json();
      if (!signData.success || !signData.data?.signedUrl) throw new Error(signData.error || "Falha ao assinar URL");

      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
      const supabase = createClient(supabaseUrl, supabaseAnonKey);

      const { error: uploadError } = await supabase.storage
        .from('documentos')
        .uploadToSignedUrl(filePath, signData.data.token, uploadFileSelected);

      if (uploadError) throw new Error(`Supabase Error: ${uploadError.message}`);

      const { data: publicUrlData } = supabase.storage.from('documentos').getPublicUrl(filePath);

      const saveRes = await fetch(`/api/routes/documents`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({
          nameFile: uploadFileName || uploadFileSelected.name,
          filePath: publicUrlData.publicUrl,
          version: parseFloat(uploadFileVersion || "1.0")
        })
      });

      if (!saveRes.ok) throw new Error("Erro ao salvar metadata no backend");
      const savedDocWrapper = await saveRes.json();
      const savedDoc = savedDocWrapper.data;

      // Auto Select ao fazer upload
      const newSelected = [...selectedDocs, savedDoc];
      setSelectedDocs(newSelected);
      onChange(newSelected.map(d => d.id));

      setIsUploading(false);
      setUploadFileSelected(null);
      setUploadFileName("");
      setUploadFileVersion("1.0");
    } catch (e: any) {
      alert(`Erro: ${e.message}`);
    } finally {
      setIsSubmittingUpload(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-5 border border-secondary rounded-lg p-5 bg-primary relative">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-semibold text-primary">Documentos Relacionados</h4>
          <p className="text-xs text-tertiary mt-1">Busque documentos pelo nome para vinculá-los ou adicione um novo.</p>
        </div>
        <Button onClick={() => setIsUploading(true)} size="sm" color="secondary" iconLeading={UploadCloud02}>
          Novo Documento
        </Button>
      </div>

      <div className="relative w-full">
        <label className="text-xs font-medium text-secondary mb-1 block">Pesquisar Arquivo Existente</label>
        <div className="flex items-center border border-primary bg-primary rounded-md focus-within:ring-1 focus-within:ring-brand-solid overflow-hidden h-10 px-3">
          <SearchSm className="w-4 h-4 text-tertiary mr-2" />
          <input
            type="text"
            className="w-full h-full outline-none text-sm text-primary placeholder-tertiary bg-transparent"
            placeholder="Digite o nome do documento..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          {isSearching && <span className="text-xs text-tertiary animate-pulse">Buscando...</span>}
        </div>

        {/* Cesta de Resultados (Dropdown flutuante simulado para não quebrar layout de quem consome) */}
        {searchTerm.trim().length > 0 && (
          <div className="absolute top-[68px] left-0 w-full bg-primary border border-secondary rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
            {searchResults.length === 0 && !isSearching ? (
              <p className="p-3 text-xs text-secondary text-center">Nenhum documento encontrado para "{searchTerm}"</p>
            ) : (
              searchResults.map(doc => {
                const isSelected = selectedIds.includes(doc.id);
                return (
                  <div 
                    key={doc.id} 
                    onClick={() => toggleSelection(doc)}
                    className="flex justify-between items-center p-3 hover:bg-secondary cursor-pointer border-b border-primary last:border-0 transition-colors"
                  >
                    <div>
                      <p className="text-sm font-medium text-primary">{doc.nameFile}</p>
                      <p className="text-xs text-tertiary">v{doc.version} &bull; ID {doc.id}</p>
                    </div>
                    <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${isSelected ? 'bg-brand-solid border-brand-solid text-white' : 'border-primary bg-primary text-transparent'}`}>
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  </div>
                )
              })
            )}
          </div>
        )}
      </div>

      {/* Cesta de Itens Selecionados Visivelmente */}
      <div className="w-full">
        <label className="text-xs font-medium text-secondary mb-2 block">Selecionados ({selectedDocs.length})</label>
        {selectedDocs.length === 0 ? (
          <div className="w-full border border-dashed border-secondary rounded-md p-4 text-center">
            <p className="text-xs text-tertiary">Nenhum documento vinculado ainda.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {selectedDocs.map(doc => (
              <div key={doc.id} className="flex justify-between items-center px-4 py-2 border border-secondary rounded-md bg-secondary animate-in fade-in duration-200">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-primary">{doc.nameFile}</span>
                  <span className="text-xs text-tertiary">v{doc.version} | ID: {doc.id}</span>
                </div>
                <button 
                  onClick={() => removeDoc(doc.id)}
                  className="p-1 rounded bg-error-secondary hover:bg-error-primary_hover/20 text-error-primary transition-colors"
                  title="Remover"
                >
                  <XClose className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Reuso Visual Rápido do Upload */}
      {isUploading && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-primary p-6 rounded-xl shadow-xl border border-secondary max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-lg font-semibold text-primary mb-2">Novo Documento Rápido</h3>
            <p className="text-sm text-secondary mb-5 leading-relaxed">
              O documento subido será automaticamente vinculado.
            </p>

            <div className="flex flex-col gap-4 mb-6">
              <div className="border-2 border-dashed border-secondary hover:border-brand-solid bg-secondary/50 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer transition-colors relative">
                <UploadCloud02 className="w-8 h-8 text-quaternary mb-3" />
                <span className="text-sm font-medium text-primary">Clique para escolher</span>
                <span className="text-xs text-tertiary mt-1">
                  {uploadFileSelected ? uploadFileSelected.name : "Nenhum selecionado"}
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

              {uploadFileSelected && (
                <div className="flex flex-col gap-3 mt-2">
                  <div>
                    <label className="block text-xs font-medium text-secondary mb-1">Nome do Arquivo</label>
                    <input
                      type="text"
                      value={uploadFileName}
                      onChange={e => setUploadFileName(e.target.value)}
                      className="w-full border border-primary bg-primary px-3 py-2 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid outline-none shadow-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-secondary mb-1">Versão</label>
                    <input
                      type="text"
                      value={uploadFileVersion}
                      onChange={e => setUploadFileVersion(e.target.value)}
                      className="w-full border border-primary bg-primary px-3 py-2 text-sm text-primary rounded-md focus:ring-1 focus:ring-brand-solid outline-none shadow-sm"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 w-full">
              <button
                onClick={() => setIsUploading(false)}
                disabled={isSubmittingUpload}
                className="px-4 py-2 border border-primary bg-primary text-secondary rounded-lg hover:bg-secondary text-sm font-medium transition-colors disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmUpload}
                disabled={!uploadFileSelected || isSubmittingUpload}
                className="px-4 py-2 bg-brand-solid text-primary_on-brand rounded-lg hover:bg-brand-solid_hover shadow-sm text-sm font-medium transition-colors disabled:opacity-50"
              >
                {isSubmittingUpload ? "Enviando..." : "Subir e Vincular"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
