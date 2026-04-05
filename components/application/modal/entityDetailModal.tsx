import { X } from "lucide-react";

export interface DetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    icon?: React.ElementType; // The component to render the small header icon
    data: {
        id: number | string;
        status: boolean;
        sections: {
            label: string;
            value: React.ReactNode;
        }[];
    };
}

export function EntityDetailModal({ isOpen, onClose, title, icon: Icon, data }: DetailModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-9999 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-black/50 backdrop-blur-sm" 
                onClick={onClose}
            ></div>
            
            {/* Modal Body */}
            <div className="relative bg-[#1A1A1A] border border-[#333333] rounded-2xl shadow-2xl w-full max-w-lg mb-8 mx-auto animate-in fade-in zoom-in-95 duration-200 overflow-hidden flex flex-col max-h-[90vh]">
                
                {/* Header */}
                <div className="flex items-center justify-between p-5 border-b border-[#333333]">
                    <div className="flex items-center gap-3">
                        {Icon && (
                            <div className="w-8 h-8 rounded-lg bg-brand-solid/10 text-brand-solid flex items-center justify-center">
                                <Icon className="w-4 h-4" />
                            </div>
                        )}
                        <h2 className="text-base font-semibold text-white tracking-wide">{title}</h2>
                    </div>
                    <button 
                        onClick={onClose}
                        className="p-1.5 rounded-md text-gray-400 hover:text-white hover:bg-[#333333] transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto flex flex-col gap-6">
                    {/* Fixed Headers (ID and Status) */}
                    <div>
                        <p className="text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">ID</p>
                        <p className="text-sm font-medium text-gray-200">{data.id}</p>
                    </div>

                    <div>
                        <p className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Status</p>
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border ${data.status ? 'bg-[#004225]/30 border-[#05603A] text-[#12B76A]' : 'bg-[#333333]/50 border-[#4d4d4d] text-gray-400'}`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${data.status ? 'bg-[#12B76A]' : 'bg-red-500'}`} />
                            {data.status ? 'Ativo' : 'Inativo'}
                        </span>
                    </div>

                    {/* Dynamic Sections */}
                    {data.sections.map((section, index) => (
                        <div key={index} className="border-t border-[#333333] pt-5">
                            <p className="text-xs font-semibold text-[#8C8C8C] mb-1.5 uppercase tracking-wider">{section.label}</p>
                            <div className="text-sm font-medium text-[#E6E6E6] whitespace-pre-wrap leading-relaxed">
                                {section.value || '-'}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <div className="p-5 border-t border-[#333333] bg-[#141414] flex justify-center">
                    <button 
                        onClick={onClose}
                        className="px-8 py-2 bg-brand-solid text-white rounded-lg hover:bg-brand-solid_hover transition-colors text-sm font-medium shadow-md shadow-brand-solid/20"
                    >
                        Fechar
                    </button>
                </div>

            </div>
        </div>
    );
}
