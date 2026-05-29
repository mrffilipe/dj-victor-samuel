import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/autoplay";
import styles from "./styles.module.css";

const images = ["/hero-1.jpg", "/hero-2.jpg", "/hero-3.jpg"];

const HeroCarousel = () => {
	return (
		<Swiper effect="fade" modules={[EffectFade, Autoplay]} autoplay={{ delay: 2500 }}>
			{images.map((item, idx) => (
				<SwiperSlide key={idx.toString()}>
					<img className={styles.image} src={item} alt={`Imagem ${idx}`} />
				</SwiperSlide>
			))}
		</Swiper>
	);
};

export default HeroCarousel;
