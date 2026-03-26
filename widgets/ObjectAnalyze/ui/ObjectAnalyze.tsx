'use client';
import AnalyzePlan from "@/shared/ui/AnalyzePlan";
import "../style.scss";
import { analyzePlanConfig } from "../config/analyzePlanConfig";

export const ObjectAnalyze = () => {
    return (
        <section className="objectAnalyze">
            <div className="container">
                <h2 className="title">Как мы анализируем объект</h2>
                <p className="subtitle objectAnalyze__subtitle">
                    Мы рассматриваем объект не как «помещение», 
                    а как инвестиционный актив
                </p>

                <div className="objectAnalyze__analyzePlan">
                    {
                        analyzePlanConfig.map((item: any, key: number) => (
                            <AnalyzePlan key={key} data={item} />
                        ))
                    }
                </div>
            </div>
        </section>
    )
}