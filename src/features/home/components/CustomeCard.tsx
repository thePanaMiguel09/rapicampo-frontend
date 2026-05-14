import { IonIcon } from "@ionic/react";
import * as allIcons from "ionicons/icons";

type IconIonic = keyof typeof allIcons;

interface CustomeCardProps {
  icon: IconIonic;
  title: string;
  lable: string;
  onClick: () => void;
}

export default function CustomeCard({
  title,
  lable,
  onClick,
  icon,
}: CustomeCardProps) {
  const iconData = allIcons[icon];

  return (
    <button
      onClick={onClick}
      className="w-[175px] bg-white border-2 border-rc-navy rounded-rc-md p-7 flex flex-col items-center gap-4 transition-all duration-150 hover:bg-rc-green-muted hover:-translate-y-1 shadow-rc-card hover:shadow-rc-card-hover"
    >
      <div className="w-16 h-16 bg-rc-green rounded-rc-sm flex items-center justify-center text-white">
        <IonIcon icon={iconData} style={{ fontSize: "32px" }} />
      </div>
      <div className="text-center">
        <p className="font-bold text-rc-navy">{title}</p>
        <p className="text-xs text-rc-text-faint">{lable}</p>
      </div>
    </button>
  );
}
