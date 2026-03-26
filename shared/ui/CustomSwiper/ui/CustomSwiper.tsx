'use client'
import 'swiper/css';
import 'swiper/css/navigation'
import 'swiper/css/autoplay'
import 'swiper/css/pagination'  // ← ДОБАВЬТЕ ЭТО! Важен для breakpoints
import 'swiper/css/scrollbar'   // ← И ЭТО тоже добавьте
import "../style.scss"
import "../style.scss"
import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";
import { Autoplay, A11y, Navigation } from 'swiper/modules';
import { CustomSwiperProps } from '../model/types';
import { defaultBreakpoints } from '@/shared/config/defaultBreakpoints';



export default function CustomSwiper({ swiperConfig, renderSlide, children }: CustomSwiperProps) {
    const modules: any[] = [Navigation, Autoplay, A11y]
    const defaultAutoplayConfig = {
        pauseOnMouseEnter: true,
        delay: 1000,
    }
    console.log('Breakpoints:', swiperConfig?.breakpoints || defaultBreakpoints);

    return (
        <Swiper
            modules={modules}
            className='customSwiper'
            slidesPerView={swiperConfig?.slidesPerView || 3}
            speed={300}
            autoplay={
                swiperConfig?.autoPlay ? swiperConfig?.autoPlay || defaultAutoplayConfig : false
            }
            breakpoints={swiperConfig?.breakpoints || defaultBreakpoints}
            spaceBetween={30} 
            loop
            draggable={false}
            navigation={swiperConfig?.navigation}
        >
            {
                swiperConfig?.slides.map((slide: any, key: number) => (
                    <SwiperSlide>
                        {
                            renderSlide ?
                            renderSlide(slide, key) :
                            children || <p>Слайдер</p>
                        }
                    </SwiperSlide>
                ))
            }
        </Swiper>
    )
}
