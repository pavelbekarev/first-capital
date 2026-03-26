import CaseVideo from "@/features/CaseVideo"
import { CaseData } from "../model/types"
import "../style.scss"

export const CaseInfo = ({ caseInfo }: { caseInfo: CaseData }) => {
    return (
        <div className="case">
            <CaseVideo
                videoSrc={caseInfo.video}
            />
            <div className="case__textContent">
                <p className="case__title">{ caseInfo.title }</p>
                <p className="case__description">{ caseInfo.description }</p>
            </div>
        </div>
    )
}