import "../style.scss";

export const BaseLabel = ({children, extraClasses}: {children: React.ReactNode, extraClasses?: string[]}) => {
    return (
        <div className={`baseLabel ${extraClasses && extraClasses.join(" ")}`}>
            {children}
        </div>
    )
}