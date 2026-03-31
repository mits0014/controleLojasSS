'use client'

import React, { useState } from 'react';
import { Badge } from '@/components/base/badges/badges';
import { Download01, File02 } from '@untitledui/icons';

export interface DocumentBadgeFile {
  id: number;
  nameFile: string;
  filePath: string;
}

interface DocumentBadgesProps {
  documents: DocumentBadgeFile[];
}

export const DocumentBadges = ({ documents }: DocumentBadgesProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!documents || documents.length === 0) {
    return <span className="text-sm text-tertiary">-</span>;
  }

  const resolveUrl = (path: string) => {
    return path.startsWith('http') 
        ? path 
        : `${process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ufolzvvqwvnumehxeyaa.supabase.co'}/storage/v1/object/public/documentos/${path}`;
  };

  return (
    <>
      <div className="flex flex-wrap gap-1">
          {documents.slice(0, 3).map((doc) => (
              <div 
                key={doc.id}
                onClick={() => window.open(resolveUrl(doc.filePath), "_blank")}
                title={doc.nameFile}
                className="cursor-pointer hover:opacity-80 transition-opacity flex"
              >
                <Badge 
                  color="gray" 
                  size="sm" 
                  className="truncate max-w-[150px]"
                >
                    {doc.nameFile}
                </Badge>
              </div>
          ))}

          {documents.length > 3 && (
              <div onClick={() => setIsModalOpen(true)}>
                <Badge 
                  color="gray" 
                  size="sm" 
                  className="cursor-pointer hover:bg-secondary_hover transition-colors font-medium border-brand-solid text-brand-solid"
                >
                    +{documents.length - 3} mais
                </Badge>
              </div>
          )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="bg-primary p-6 rounded-xl shadow-xl border border-secondary max-w-md w-full animate-in fade-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-primary">Documentos Relacionados ({documents.length})</h3>
                  <button 
                    onClick={() => setIsModalOpen(false)} 
                    className="text-tertiary hover:text-primary transition-colors text-xl font-medium"
                  >
                    &times;
                  </button>
                </div>
                
                <div className="max-h-80 overflow-y-auto pr-2 flex flex-col gap-2">
                  {documents.map(doc => (
                    <div 
                      key={doc.id} 
                      className="flex items-center justify-between p-3 border border-secondary rounded-lg bg-secondary hover:bg-secondary_hover transition-colors cursor-pointer"
                      onClick={() => window.open(resolveUrl(doc.filePath), "_blank")}
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <File02 className="w-5 h-5 text-tertiary shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-primary truncate max-w-[250px]">{doc.nameFile}</p>
                          <p className="text-xs text-tertiary">ID: {doc.id}</p>
                        </div>
                      </div>
                      <Download01 className="w-4 h-4 text-tertiary" />
                    </div>
                  ))}
                </div>

                <div className="flex justify-end mt-6">
                    <button
                        onClick={() => setIsModalOpen(false)}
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
