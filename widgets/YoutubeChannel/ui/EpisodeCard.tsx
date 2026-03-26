import { EpisodeData } from "@/entities/Episode";
import "../style.scss";
import Link from "next/link";

export const EpisodeCard = ({ episodeItem }: { episodeItem: EpisodeData }) => {
    const hasLogo = episodeItem.logo && episodeItem.logo.trim() !== "";

    return (
        <div className="episodeCard">
            <div 
                className="episodeCard__logo" 
                style={
                    hasLogo
                    ? 
                    { background: `url(${episodeItem.logo})` } 
                    : 
                    {background: "#D9D9D9"}
                }
            >
                {
                    !episodeItem.logo && 
                    <span className="episodeCard__label">Сми лого</span>
                }
            </div>
            <p className="episodeCard__text episodeCard__title">{ episodeItem.title }</p>
            <p className="episodeCard__text">{ episodeItem.description }</p>
            <Link 
                href={episodeItem.videoLink} 
                className="episodeCard__text episodeCard__text--link" 
                aria-label="Смотреть на Ютуб"
            >
                Смотреть на Ютуб
            </Link>
        </div>
    )
}
