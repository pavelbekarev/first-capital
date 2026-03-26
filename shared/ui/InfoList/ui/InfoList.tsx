'use client';
import "../style.scss";

export const InfoList = (
    { 
        title, 
        listItems, 
        children, 
        extraClasses 
    }: 
    {
        title?: string; 
        listItems: string[]; 
        children?: React.ReactNode; 
        extraClasses?: string[]
    }) => {
    return (
        <div className="infoList">
            {
                children ? 
                children : 
                <p 
                    className={`infoList__title ${extraClasses && extraClasses.join(" ")}`}
                >
                    { title }
                </p>
            }
            <ul className="infoList__list">
                {
                    listItems.map((item: any, key: number) => (
                        <li 
                            key={key} 
                            className={`infoList__list-item ${extraClasses && extraClasses.join(" ")}`}
                        >
                            { item }
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}