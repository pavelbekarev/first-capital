import "../style.scss"
import Logo from "@/shared/ui/Logo"
import Image from "next/image"
import tgIcon from "@/assets/tgIcon.svg"
import waIcon from "@/assets/whatsappIcon.svg"
import youtubeIcon from "@/assets/youtubeIcon.svg"
import Link from "next/link"

export const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__topContent">
                    <Logo />
                    <div className="footer__addressData">
                        <span className="footer__text">
                            127018, Москва,<br/>
                            Полковая, д.3, стр. 2,<br/>
                            тел. +7 (499) 577-00-61
                        </span>
                        <span className="footer__text">
                            196084, Санкт-Петербург,<br/>
                            Московский пр., д.79А,<br/>
                            тел. +7 (812) 385-05-33
                        </span>
                    </div>
                    <div className="footer__contacts">
                        <div className="footer__socials">
                            <Link href={"/"}>
                                <Image src={tgIcon} alt="Иконка телеграм" />
                            </Link>
                            <Link href={"/"}>
                                <Image src={waIcon} alt="Иконка whatsapp" />
                            </Link>
                            <Link href={"/"}>
                                <Image src={youtubeIcon} alt="Иконка ютуб" />
                            </Link>
                        </div>
                        <span className="footer__text">E-mail: 01@ce-na.ru</span>
                    </div>
                </div>
                <div className="footer__bottomContent">
                    <div className="footer__textContent">
                        <span className="footer__text">© 2025 «1Капиталь»</span>
                        <span className="footer__text">ОГРН: 1089847138765</span>
                        <span className="footer__text">ИНН: 7807334205 </span>
                    </div>
                    <Link href={"/policy"} className="footer__link">
                        <span className="footer__text">Политика конфиденциальности</span>
                    </Link>
                </div>
                

            </div>
        </footer>
    )
}