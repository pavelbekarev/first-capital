import "../style.scss";
import { Mail, Phone } from "lucide-react"
import Logo from "../../Logo"
import Burger from "../../Burger";
import Link from "next/link";

export const NavBar = () => {
    return (
        <div className="navbar container">
            <Logo />
            <div className="navbar__controls">
                <Link
                    href={"mailto:mail@gmail.com"} 
                    className="navbar__item"
                    aria-label="Написать на электронную почту"
                >
                    <Mail color="#fff" size={20} />
                    01@ce-na.ru
                </Link>
                <Link 
                    className="navbar__item" 
                    href={"tel: +7 (499) 577-00-61"} 
                    aria-label="Позвонить по номеру +7 (499) 577-00-61" 
                >
                    <Phone color="#fff" size={20} />
                    +7 (499) 577-00-61
                </Link>
                <Burger />
            </div>
        </div>
    )
}