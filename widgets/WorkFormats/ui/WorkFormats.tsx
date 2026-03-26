'use client';
import WorkCard from "@/shared/ui/WorkCard";
import { workFormatsList } from "../config/workFormatsList";
import "../style.scss";

export const WorkFormats = () => {
    return (
        <div className="workFormats">
            <h2 className="subtitle workFormats__title">
                Форматы работы
            </h2>

            <div className="workFormats__formats">
                {workFormatsList.map((item: any, key: number) => (
                    <WorkCard 
                        key={key} 
                        workCardData={item} 
                    />
                ))}
            </div>
        </div>
    )
}