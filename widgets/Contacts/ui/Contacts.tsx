import "../style.scss"
import BaseLabel from "@/shared/ui/BaseLabel"
import Image from "next/image"
import starsIcon from "@/assets/starsIcon.svg"
import tgIcon from "@/assets/tgIcon.svg"
import waIcon from "@/assets/whatsappIcon.svg"
import Link from "next/link"

export const Contacts = () => {
    return (
        <section className="contacts">
            <div className="container contacts__wrapper">
                <div className="contacts__content">
                    <BaseLabel extraClasses={['contacts__label']}>
                        <Image src={starsIcon} alt="Иконка звезд" />
                        Москва и Санкт-Петербург
                    </BaseLabel>
                    <h2 className="title contacts__title">Контакты</h2>

                    <div className="contacts__contactData">
                        <div className="contacts__contactData-item">
                            <p className="contacts__text contacts__text--s">Адрес</p>
                            <p className="contacts__text">127018, Москва, Полковая, д.3, стр. 2,</p>
                        </div>
                        <div className="contacts__contactData-item">
                            <p className="contacts__text contacts__text--s">Телефон</p>
                            <p className="contacts__text">+7 (499) 577-00-61</p>
                        </div>
                        <div className="contacts__contactData-item">
                            <p className="contacts__text contacts__text--s">Эл.адрес</p>
                            <p className="contacts__text">01@ce-na.ru</p>
                        </div>
                        <div className="contacts__contactData-item">
                            <p className="contacts__text contacts__text--s">Мессенджеры</p>
                            <div className="contacts__contactData-socials">
                                <Link href={'/'} className="contacts__contactData-link" aria-label="Перейти в телеграм" >
                                    <Image src={tgIcon} className="contacts__contactData-img" alt="Телеграм"/>
                                </Link>
                                <Link href={'/'} className="contacts__contactData-link" aria-label="Перейти в WhatsApp" >
                                    <Image src={waIcon} className="contacts__contactData-img" alt="WhatsApp"/>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="contacts__orgData">
                        <span className="contacts__text">ОГРН: 1089847138765</span>
                        <span className="contacts__text">ИНН: 7807334205 </span>
                    </div>
                </div>
            </div>
        </section>
    )
}