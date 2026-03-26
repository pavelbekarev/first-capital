import "../style.scss";
import { CheckCircle2 } from "lucide-react";
import checkIcon from "@/assets/checkIcon.svg"
import Image from "next/image";

export const HeaderAdvantage = ({accentText, description}: {accentText: string, description: string}) => {
    return (
        <div className="headerAdvantage">
            <Image src={checkIcon} alt="Иконка галочки" />
            <div className="headerAdvantage__textContent">
                <p className="title headerAdvantage__text headerAdvantage__text--accent">{accentText}</p>
                <p className="title headerAdvantage__text">{description}</p>
            </div>
        </div>
    )
}