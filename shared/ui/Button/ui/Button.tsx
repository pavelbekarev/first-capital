'use client';
import "../style.scss"

export const Button = (
    { 
        buttonText, 
        click,
        extraClasses 
    }: 
    { 
        buttonText: string; 
        click?: () => void;
        extraClasses?: string[] 
    }
) => {
    return (
        <button 
            onClick={click && click} 
            className={`button ${extraClasses && extraClasses.join(" ")}`}
        >
            { buttonText }
        </button>
    )
}