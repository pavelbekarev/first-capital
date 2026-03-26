import Button from "@/shared/ui/Button";
import { ProjectCard } from ".."
import { getProjects } from "../api/getProjects"
import { ProjectData } from "../model/types";
import "../style.scss"

export const ReleasedProjects = async () => {
    const projects = await getProjects();

    return (
        <section className="releasedProjects">
            <div className="container">
                <h2 className="title releasedProjects__title">Реализованные проекты</h2>
                <div className="releasedProjects__projectsGrid">
                    {
                        projects.map((project: ProjectData, key: number) => (
                            <ProjectCard key={key} projectData={project} />
                        ))
                    }
                </div>

                {/* TODO: Сделать фичу - GiveProject */}
                <Button 
                    extraClasses={['releasedProjects__btn']} 
                    buttonText="Отдать объект"
                />
            </div>

        </section>
    )
}
