import "../style.scss"
import { WorkCardData } from "../../../types/WorkCardData"

export const WorkCard = ({ workCardData }: { workCardData: WorkCardData }) => {
    return (
        <div className="workCard">
            <h2 className="workCard__title">{ workCardData.title }</h2>
            <p className="workCard__text">{ workCardData.description }</p>
            {workCardData.footerDesc && <p className="workCard__text workCard__text--accent">{ workCardData.footerDesc }</p>}
        </div>
    )
}
