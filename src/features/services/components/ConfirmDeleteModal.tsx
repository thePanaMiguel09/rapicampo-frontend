import { IonIcon } from "@ionic/react";

interface ConfirmDeleteModalProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDeleteModal = ({
  onConfirm,
  onCancel,
}: ConfirmDeleteModalProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-rc-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-rc-slide-up">
        <div className="p-8 text-center">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
            <IonIcon name="warning-otline" size="32px" />
          </div>
          <h3 className="text-xl font-bold text-rc-text mb-2">
            ¿Eliminar servicio?
          </h3>
          <p className="text-sm text-rc-text-soft mb-6">
            Esta acción no se puede deshacer. El servicio será eliminado
            permanentemente.
          </p>
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 bg-rc-bg-alt text-rc-text py-3 rounded-full font-bold border border-rc-border-soft hover:bg-gray-100 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 bg-red-500 text-white py-3 rounded-full font-bold hover:bg-red-600 transition-colors"
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
