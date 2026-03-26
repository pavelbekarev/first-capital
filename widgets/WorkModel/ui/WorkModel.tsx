'use client'
import BaseLabel from "@/shared/ui/BaseLabel";
import "../style.scss"
import WorkFormats from "@/widgets/WorkFormats";

export const WorkModel = () => {
    const workModelLabels = [
        {
            id: 1,
            title: 'Зайти в проект деньгами',
        },
        {
            id: 2,
            title: 'Разработать концепцию',
        },
        {
            id: 3,
            title: 'Сделать финансовую модель',
        },
        {
            id: 4,
            title: 'Организовать стройку',
        },
        {
            id: 5,
            title: 'Заселить арендаторов',
        },
        {
            id: 6,
            title: 'Или просто взять объект в управление',
        }
    ];

    return (
        <section className="workModel">
            <div className="container">
                <h2 className="title workModel__title">
                    Есть объект с потенциалом, но нет денег или команды?
                </h2>
                <p className="subtitle workModel__subtitle">Мы можем</p>

                <div className="workModel__labels">
                    {
                        workModelLabels.map((item: any, key: number) => (
                            <BaseLabel key={key} extraClasses={['workModel__label']}>
                                { item.title }
                            </BaseLabel>
                        ))
                    }
                </div>

                <WorkFormats />
            </div>
        </section>
    )
} 