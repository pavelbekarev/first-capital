import { staticAdvantages } from "../config/staticAdvantages"
import { AdvantageData } from "../model/types"
import "../style.scss"
import { AdvantageBlock } from "./AdvantageBlock"

export const WhyUs = () => {
    return (
        <section className="whyUs">
            <div className="container">
                <h2 className="title whyUs__title">Почему мы</h2>
                <div className="whyUs__advantages">
                    {
                        staticAdvantages.map((item: AdvantageData, key: number) => (
                            <AdvantageBlock key={key} data={item} />
                        ))
                    }
                </div>
            </div>
        </section>
    )
}