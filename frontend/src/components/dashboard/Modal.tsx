"use client";

import React, { useEffect, useRef } from "react";
import { X, Loader2 } from "lucide-react";

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  onSubmit: (data: Record<string, FormDataEntryValue>) => Promise<void> | void;
  children: React.ReactNode;
  submitLabel?: string;
  cancelLabel?: string; // opcional: mostra botão de cancelar
  submitVariant?: "primary" | "danger" | "success"; // para mudar cor do botão
  size?: "sm" | "md" | "lg"; // controle de largura
  loading?: boolean; // controle externo de loading (opcional)
}

export const Modal: React.FC<ModalProps> = ({
  open,
  title,
  onClose,
  onSubmit,
  children,
  submitLabel = "Salvar",
  cancelLabel = "Cancelar",
  submitVariant = "primary",
  size = "md",
  loading: externalLoading = false,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [internalSubmitting, setInternalSubmitting] = React.useState(false);
  const submitting = externalLoading || internalSubmitting;

  // Fecha com Esc
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, onClose]);

  // Foco automático no primeiro input e trap focus básico
  useEffect(() => {
    if (!open) return;

    const modalElement = modalRef.current;
    if (!modalElement) return;

    // Foca no primeiro input/textarea/button
    const focusable = modalElement.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length > 0) {
      (focusable[0] as HTMLElement).focus();
    }

    // Trap focus dentro do modal
    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const first = focusable[0] as HTMLElement;
      const last = focusable[focusable.length - 1] as HTMLElement;

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    modalElement.addEventListener("keydown", handleTab);
    return () => modalElement.removeEventListener("keydown", handleTab);
  }, [open]);

  if (!open) return null;

  // Variantes do botão submit
  const submitStyles = {
    primary: "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700",
    danger: "bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700",
    success: "bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700",
  };

  // Tamanhos
  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose} // fecha ao clicar fora
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Clique fora fecha, mas não propaga para dentro */}
      <div
        className={`
          relative bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 
          rounded-2xl shadow-2xl border border-gray-700/50 
          p-6 md:p-8 w-full ${sizeClasses[size]} 
          transform transition-all duration-300 
          animate-in fade-in zoom-in-95
          focus:outline-none
        `}
        ref={modalRef}
        onClick={(e) => e.stopPropagation()} // impede fechamento ao clicar dentro
        tabIndex={-1}
      >
        {/* Botão fechar */}
        <button
          className="
            absolute top-4 right-4 p-2 rounded-full 
            text-gray-400 hover:text-white hover:bg-gray-800/60 
            focus:outline-none focus:ring-2 focus:ring-purple-500/50 
            transition-all duration-200
          "
          onClick={onClose}
          aria-label="Fechar modal"
        >
          <X size={20} />
        </button>

        {/* Título */}
        <h2
          id="modal-title"
          className="text-xl md:text-2xl font-bold text-white mb-6 pr-10"
        >
          {title}
        </h2>

        {/* Conteúdo (form fields) */}
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setInternalSubmitting(true);
            const formData = new FormData(e.currentTarget);
            const data = Object.fromEntries(formData);
            try {
              await onSubmit(data);
              onClose();
            } finally {
              setInternalSubmitting(false);
            }
          }}
          className="space-y-5"
        >
          <div className="space-y-4">{children}</div>

          {/* Botões de ação */}
          <div className="flex gap-3 mt-8">
            {cancelLabel && (
              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                className="
                  flex-1 py-3 px-4 rounded-xl font-medium 
                  bg-gray-800 hover:bg-gray-700 text-gray-200 
                  border border-gray-700 transition-all duration-200
                  disabled:opacity-50
                "
              >
                {cancelLabel}
              </button>
            )}

            <button
              type="submit"
              disabled={submitting}
              className={`
                flex-1 py-3 px-4 rounded-xl font-semibold text-white 
                shadow-lg transition-all duration-200
                flex items-center justify-center gap-2
                ${submitStyles[submitVariant]}
                disabled:opacity-70 disabled:cursor-not-allowed
                hover:scale-[1.02] hover:shadow-xl
              `}
            >
              {submitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Processando...
                </>
              ) : (
                submitLabel
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};