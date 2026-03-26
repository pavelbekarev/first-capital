import "../style.scss"
import { AdvantageData } from "../model/types"

export const AdvantageBlock = ({ data }: { data: AdvantageData }) => {
    return (
        <div className="advantageBlock">
            {
                Array.isArray(data.title) ?
                <>
                    <p 
                        className="
                            advantageBlock__title 
                            advantageBlock__title--accent 
                            advantageBlock__title--extra
                        "
                    >
                        { data.title[0] }
                    </p>
                    <p className="advantageBlock__text advantageBlock__text--l">
                        { data.title[1] }
                    </p>
                </>
                :
                <span className="advantageBlock__title">
                    { data.title }
                </span>
            }
            {
                data.itemsList && 
                <div className="advantageBlock__listContent">
                    {
                        data.listTitle && 
                        <p className="advantageBlock__text advantageBlock__listTitle">
                            { data.listTitle }
                        </p>
                    }
                    <ul className="advantageBlock__list">
                        {
                            data.itemsList.map((item: string, key: number) => (
                                <li 
                                    key={key}
                                    className="advantageBlock__list-item advantageBlock__text"
                                >
                                    { item }
                                </li>
                            ))
                        }
                    </ul>
                </div>
            }
            {
                data.bottomText &&
                <p className="advantageBlock__bottomText">
                    { data.bottomText }
                </p>
            }
        </div>
    )
}