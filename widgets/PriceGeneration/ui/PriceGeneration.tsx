'use client';
import "../style.scss";
import InfoList from "@/shared/ui/InfoList";
import Button from "@/shared/ui/Button";

export const PriceGeneration = () => {
    const priceGenerationList = [
        'Текущий денежный поток',
        'Потенциальный денежный поток',
        'Риски',
        'Ликвидность',
    ]

    return (
        <section className="priceGeneration">
            <div className="container">
                <div className="priceGeneration__content">
                    <h2 className="title priceGeneration__title">
                        Как формируется цена
                    </h2>
                    <InfoList 
                        title="Мы считаем" 
                        listItems={priceGenerationList} 
                        extraClasses={['priceGeneration__infoList']} 
                    />
                    <p className="subtitle priceGeneration__text">
                        Если объект генерирует понятный денежный поток и имеет реальный потенциал — мы готовы его покупать.
                    </p>
                    {/* TODO: Button ниже - это фича GetQuote */}
                    <Button 
                        buttonText="Получить расчет стоимости" 
                        extraClasses={['priceGeneration__getCostCalculation']} 
                    />
                </div>
            </div>
        </section>
    )
}