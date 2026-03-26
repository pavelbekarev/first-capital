'use client'
import "../style.scss"
import BaseLabel from "@/shared/ui/BaseLabel";
import InfoList from "@/shared/ui/InfoList";
import Button from "@/shared/ui/Button";

export const LendMoney = () => {
    const lendMoneyLabels = [
        {
            id: 1,
            title: "До 50 млн ₽",
        },
        {
            id: 2,
            title: "Решение за 3 дня",
        },
        {
            id: 3, 
            title: "Без банковской бюрократии"
        },
    ];

    return (
        <section className="lendMoney">
            <div className="container">
                <h2 className="title lendMoney__title">
                    Нужны деньги, но не хотите продавать объект?
                </h2>
                <p className="subtitle lendMoney__subtitle">Выдаем займ под залог коммерческой недвижимости</p>

                <div className="lendMoney__labels">
                    {
                        lendMoneyLabels.map((item: any, key: number) => (
                            <BaseLabel
                                key={key}
                                extraClasses={['lendMoney__label']}
                            >
                                {item.title}
                            </BaseLabel>
                        ))
                    }
                </div>
                <div className="lendMoney__content">
                    <div className="lendMoney__content-left">
                        <h2 className="title lendMoney__content-title">Почему мы не тратим время?</h2>
                        <p className="subtitle lendMoney__content-subtitle">
                            Мы профессиональные оценщики с 2011 года. Работаем с банками при выдаче кредитов для залога и с их проблемными активами. Регулярно оцениваем объекты для кредитования, реструктуризации и судебных процессов. Понимаем “реальную” стоимость активов. Ориентируемся не на объявления, а на цены реальных сделок, на реальные арендные ставки и реальную ликвидность
                        </p>

                        <InfoList 
                            title="Поэтому мы можем"
                            listItems={[
                            'Быстро определить реальную стоимость',
                            'Адекватно оценить залог',
                            'Принять решение без бюрократии',
                        ]} />

                        <p className="lendMoney__content-text lendMoney__content-text--accent">
                            Мы не отправляем объект «на комитеты» — быстрое решение
                        </p>
                    </div>
                    <div className="lendMoney__content-right">
                        <h2 className="title lendMoney__content-title">Условия</h2>
                        <p className="subtitle lendMoney__content-subtitle">
                            Ставка формируется индивидуально на основе:
                        </p>
                        <InfoList listItems={[
                            'Юридической чистоты',
                            'Ликвидности объекта',
                            'Срока займа',
                            'Суммы займа'
                        ]} />

                        <p className="lendMoney__content-text">
                            <span className="lendMoney__content-text--accent">Ориентир:</span> ключевая ставка + ~10%
                        </p>
                        <Button 
                            buttonText="Получить предварительное одобрение" 
                            extraClasses={['lendMoney__content-getDemoApproval']} 
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}