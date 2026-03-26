import { AnalyzeType } from "@/shared/types/AnalyzePlan";
import "../style.scss";
import InfoList from "../../InfoList";

export const AnalyzePlan = ({data}: {data: AnalyzeType}) => {
    return (
        <div className="analyzePlan">
            <h2 className="analyzePlan__title">{ data.planTitle }</h2>

            <InfoList listItems={data.listItems} >
                <p className="analyzePlan__label">{ data.label }</p>
            </InfoList>
            {data.bottomText && 
                <p className="analyzePlan__label analyzePlan__label--accent">
                    { data.bottomText }
                </p>
            }
        </div>
    )
}
