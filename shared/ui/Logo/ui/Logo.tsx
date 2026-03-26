import "../style.scss";
import Image from "next/image"
import logo from "@/assets/logo.svg"

export const Logo = ({extraClasses}: {extraClasses?: string[]}) => {
    return (
        <Image src={logo} alt="Логотип 'Капиталь'" />
    )
}