'use client'
import NavBar from "@/shared/ui/NavBar";
import "../style.scss";
import Image from "next/image";
import starsIcon from "@/assets/starsIcon.svg"
import HeaderAdvantage from "@/shared/ui/HeaderAdvantage";
import MakeDealForm from "@/features/MakeDealForm";
import BaseLabel from "@/shared/ui/BaseLabel";

export const Header = () => {
    return (
        <header className="header">
            <div className="header__navbarWrapper">
                <NavBar />  
            </div>
            <div className="container">
                <div className="header__content">
                    <div className="header__textContent">
                        <BaseLabel extraClasses={['header__label']}>
                            <Image src={starsIcon} alt="Иконка звезд" />
                            Москва и Санкт-Петербург
                        </BaseLabel>
                        <h1 className="title title--header header__title">
                            Выкуп коммерческой недвижимости<br/> до <span className="title--accent">50 млн</span> ₽ за 3 дня
                        </h1>
                        <p className="header__text">
                            Или кредит под залог или совместная реализация проекта
                        </p>
                        <p className="header__text">
                            Рассматриваем объекты: офисные и торговые помещения, склады
                        </p>
                    </div>
                    <MakeDealForm />
                    <div className="header__advantages">
                        <HeaderAdvantage accentText="15+" description="лет работаем на рынке коммерческой недвижимости" />
                        <HeaderAdvantage accentText="10+" description="объектов выкуплено и профинансировано" />
                        <HeaderAdvantage accentText="98%" description="заявок получают решение" />
                    </div>
                </div>
                
            </div>
        </header>
    )
}