import "../style.scss"
import { getEpisodes } from "@/entities/Episode";
import YoutubeSlider from "@/widgets/YoutubeSlider"

export const YoutubeChannel = async () => {
    try {
        const episodes = await getEpisodes();
    
        return (
            <section className="youtubeSection">
                <div className="container">
                    <h2 className="title youtubeSection__title">
                        Ведем YouTube-канал о недвижимости и экономике
                    </h2>
    
                    <div className="youtubeSection__cardsGrid">
                        <YoutubeSlider episodes={episodes} />
                    </div>
                </div>
            </section>
        )
    } catch (e) {
        return (
            <section className="youtubeSection">
                <div className="container">
                    <h2 className="title youtubeSection__title">
                        Ведем YouTube-канал о недвижимости и экономике
                    </h2>
    
                    <p>Не удалось загрузить эпизоды. Повторите попытку позже</p>
                </div>
            </section>
        )
    }
}