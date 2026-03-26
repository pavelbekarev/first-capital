'use client';

import "../style.scss";
import BaseLabel from "@/shared/ui/BaseLabel";
import InfoList from "@/shared/ui/InfoList";
import { labels } from "../config/labels";
import { workingWithConfig } from "../config/workingWithConfig";

export const FastSale = () => {
    return (
        <section className="fastSale">
            <div className="container">
                <div className="fastSale__head">
                    <h2 className="title">Нужно продать объект быстро?</h2>
                    <p className="subtitle fastSale__text fastSale__text--s">
                        Мы покупаем коммерческую недвижимость в Москве
                        и Санкт-Петербурге за собственные средства
                    </p>
                    <div className="fastSale__labels">
                        {
                            labels.map((item: any, key: number) => {
                                const ItemComponent = item.icon;
                                return (
                                    <BaseLabel key={key} extraClasses={['fastSale__label']}>
                                        <ItemComponent size={20} color="red" />
                                        {item.title}
                                    </BaseLabel>
                                )
                            })
                        }
                    </div>
                </div>
                <div className="fastSale__content">
                    <h2 className="title fastSale__subtitle">Работаем в том числе с: </h2>
                    <p className="subtitle fastSale__text">
                        Обременениями, судебными спорами,<br /> долгами и проблемными арендаторами
                    </p>
                    
                    <InfoList 
                        title={workingWithConfig.title} 
                        listItems={workingWithConfig.listItems} 
                    />
                    
                    <p className="subtitle--description fastSale__text fastSale__text--description">
                        Понимаем <span className="fastSale__text--accent">“особые”</span> формулировки в выписке ЕГРН или карточке арбитражного дела. 
                        Мы анализируем структуру рисков, считаем сроки, моделируем денежный поток и принимаем решение на основе финансовой модели.
                        Если объект <span className="fastSale__text--accent">имеет потенциал</span> — мы его рассматриваем.
                    </p>
                </div>
            </div>
        </section>
    )
}