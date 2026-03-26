'use client'

import { EpisodeData } from "@/entities/Episode"
import CustomSwiper from "@/shared/ui/CustomSwiper"
import { EpisodeCard } from "@/widgets/YoutubeChannel/ui/EpisodeCard"

export const YoutubeSlider = ({ episodes }: {episodes: EpisodeData[]}) => {
    return (
        <CustomSwiper 
            swiperConfig={{
                slides: episodes,
                slidesPerView: 3,
            }}
            renderSlide={
                (slide: EpisodeData) => (
                    <EpisodeCard 
                        key={slide.id} 
                        episodeItem={slide}
                    />
                )
            }
        />
    )
}