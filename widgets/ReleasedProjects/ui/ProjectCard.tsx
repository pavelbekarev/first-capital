import BaseLabel from '@/shared/ui/BaseLabel'
import { ProjectData } from '../model/types'
import '../style.scss'
import { MapPin } from 'lucide-react'

export const ProjectCard = (
    { projectData }: 
    { projectData?: ProjectData }) => {
    return (
        <div className="projectCard">
            <BaseLabel extraClasses={['projectCard__locationLabel']}>
                <MapPin color='#c12626' />
                { projectData?.city }
            </BaseLabel>
            <div className="projectCard__textInfo">
                <p className='subtitle projectCard__title'>{ projectData?.title }</p>
                <p className='projectCard__description'>{ projectData?.description }</p>
            </div>
        </div>
    )
}