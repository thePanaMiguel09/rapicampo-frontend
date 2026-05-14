import { IonIcon } from "@ionic/react";

interface SuccessModalProps {
  message: string;
  onClose: () => void;
}

export const Successmodal = ({ message, onClose }: SuccessModalProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 animate-rc-fade-in">
      <div className="bg-white p-8 rounded-3xl max-w-xs w-full text-center shadow-rc-card animate-rc-slide-up">
        <div className="w-16 h-16 bg-rc-green/10 text-rc-green rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
          <IonIcon name="checkmark-outline" size="32px" />
        </div>
        <p className="font-bold text-rc-text mb-6">{message}</p>
        <button
          onClick={onClose}
          className="w-full bg-rc-navy text-white py-3 rounded-full font-bold hover:opacity-90 transition-opacity"
        >
          Entendido
        </button>
      </div>
    </div>
  );
};
