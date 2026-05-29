"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import {
	EffectCreative,
	Autoplay,
	Pagination,
	Navigation,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-creative";
import "swiper/css/autoplay";
import "swiper/css/pagination";
import "swiper/css/navigation";
import styles from "./styles.module.css";

const images = [
	{
		id: 1,
		img: "/gallery-4.jpg",
		title: "Imagem 4",
	},
	{
		id: 2,
		img: "/about.jpg",
		title: "Imagem 1",
	},
	{
		id: 3,
		img: "/gallery-3.jpg",
		title: "Imagem 4",
	},
	{
		id: 4,
		img: "/gallery-4.jpg",
		title: "Imagem 2",
	},
	{
		id: 5,
		img: "/about.jpg",
		title: "Imagem 3",
	},
	{
		id: 6,
		img: "/gallery-3.jpg",
		title: "Imagem 2",
	},
];

const GalleryCarousel = () => {
	return (
		<Swiper
			effect={"creative"}
			creativeEffect={{
				prev: {
					shadow: true,
					translate: [0, 0, -400],
				},
				next: {
					translate: ["100%", 0, 0],
				},
			}}
			grabCursor={true}
			centeredSlides={true}
			slidesPerView="auto"
			coverflowEffect={{
				rotate: 50,
				stretch: 0,
				depth: 100,
				modifier: 1,
				slideShadows: true,
			}}
			modules={[EffectCreative, Autoplay, Pagination, Navigation]}
			autoplay={{ delay: 3000 }}
			pagination={true}
			navigation={true}
		>
			{images.map((item, idx) => (
				<SwiperSlide key={item.id}>
					<img className={styles.image} src={item.img} alt={`Imagem ${idx}`} />
				</SwiperSlide>
			))}
		</Swiper>
	);
};

export default GalleryCarousel;
