'use client'

import "../style.scss"
import CustomSwiper from "@/shared/ui/CustomSwiper";
import { getCases } from "../api/getCases"
import { CaseData } from "../model/types";
import { CaseInfo } from "./CaseInfo";
import { useEffect, useState } from "react";

export const Cases = () => {
    const [cases, setCases] = useState<CaseData[]>([]);

    useEffect(() => {
        const fetchCases = async () => {
            const data = await getCases();

            setCases(data);
        }

        fetchCases();
    }, [])

    return (
        <section className="cases">
            <div className="container">
                <h2 className="title cases__title">Кейсы</h2>
                <div className="cases__casesGrid">
                    <CustomSwiper 
                        swiperConfig={
                            { 
                                slides: cases, 
                            }
                        } 
                        renderSlide={(slide, key) => (
                            <CaseInfo key={key} caseInfo={slide} />
                        )}
                    />
                </div>
            </div>
        </section>
    )
}