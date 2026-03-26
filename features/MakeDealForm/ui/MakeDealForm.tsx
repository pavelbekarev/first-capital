'use client'
import Button from "@/shared/ui/Button";
import "../style.scss";

export const MakeDealForm = () => {
    const makeDealFormConfig = {
        radio: [
            {
                id: 'getCredit',
                name: 'dealType',
                label: "Быстро продать объект",
                required: true,
            },
            {
                id: 'fastSell',
                name: 'dealType',
                label: "Получить кредит под залог",
                required: true,
            },
            {
                id: 'releaseProject',
                name: 'dealType',
                label: "Реализовать проект",
                required: true,
            }
        ],
        inputs: [
            {
                id: "name",
                placeholder: "Имя",
                type: "text",
                required: true,
            },
            {
                id: "phone",
                placeholder: "Телефон",
                type: "text",
                required: true,
            },
            {
                id: "description",
                placeholder: "Описание задачи...",
                type: "textarea",
                required: true,
            }
        ],
    };

    return (
        <form className="makeDealForm">
            {/* only radio */}
            <div className="makeDealForm__radioInputs">
                <h2 className="makeDealForm__title">Тип сделки</h2>
                {
                    makeDealFormConfig.radio.map((item: any, key: number) => (
                        <div className="makeDealForm__radioInputs-item" key={key}>
                            <input required={item.required} className="makeDealForm__radioInput" type="radio" id={item.id} name={item.name} />
                            <label className="makeDealForm__label" htmlFor={item.id}>
                                {item.label}
                            </label>
                        </div>
                    ))
                }
            </div>
            {/* inputs */}
            <div className="makeDealForm__inputs">
                {/* <input type="text" placeholder="Имя" /> */}
                {
                    makeDealFormConfig.inputs.map((item: any, key: number) => {
                        if (item.type === 'textarea') {
                            return <textarea required={item.required} className="makeDealForm__input" id={item.id} placeholder={item.placeholder} key={key} />
                        } else {
                            return <input required={item.required} className="makeDealForm__input" id={item.id} type={item.type} placeholder={item.placeholder} key={key} />
                        }
                    })
                }
            </div>
            
            {/* TODO: Кнопка ниже - это фича GetObjectRating */}
            <Button
                buttonText="Получить оценку объекта"
                extraClasses={['makeDealForm__submitBtn']}
            />
            <div className="makeDealForm__agreePolicy">
                <input required className="makeDealForm__checkbox" type="checkbox" name="agreePolicy" id="agreePolicy" />
                <label className="makeDealForm__label makeDealForm__label-agreePolicy" htmlFor="agreePolicy">
                    Отправляя свои данные вы даете согласие на их обработку в соответствии с политикой конфидециальности
                </label>
            </div>
        </form>
    );
}