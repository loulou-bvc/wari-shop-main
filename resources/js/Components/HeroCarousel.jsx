// resources/js/Pages/Components/HeroCarousel.jsx
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel, Pagination, Autoplay } from 'swiper/modules';
import { useTranslation } from 'react-i18next'; // ✅

import 'swiper/css';
import 'swiper/css/pagination';

const slides = [
    {
        image: "https://images.unsplash.com/photo-1598281031430-22681c3c474b?q=80&w=3209&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "-15% sur tous les meubles de jardin*",
        subtitle: "Réservée aux Membres Privilège",
        badge: "Offre exclusive",
        button: {
            label: "J'en profite",
            href: "/products"
        }
    },
    {
        image: "https://images.unsplash.com/photo-1568087924826-9a43624e8778?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "Jusqu'à -20% sur une sélection*",
        subtitle: "Foncez !",
        badge: "Bon Plan",
        button: {
            label: "Voir les produits",
            href: "/categories"
        }
    },
    {
        image: "https://plus.unsplash.com/premium_photo-1681131451192-fd2067c64414?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "Nouveautés exclusives*",
        subtitle: "Découvrez notre nouvelle collection",
        badge: "Nouveau",
        button: {
            label: "Explorer",
            href: "/new-arrivals"
        }
    },
    {
        image: "https://images.unsplash.com/photo-1714358748290-1f5ed176443b?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "Offres spéciales d'été*",
        subtitle: "Préparez votre maison pour l'été",
        badge: "Promotion",
        button: {
            label: "Voir les offres",
            href: "/summer-deals"
        }
    },
    {
        image: "https://images.unsplash.com/photo-1546472466-081e1113893a?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "Améliorez votre espace de travail*",
        subtitle: "Des bureaux et chaises ergonomiques",
        badge: "Confort",
        button: {
            label: "Découvrir",
            href: "/workspace"
        }
    },
    {
        image: "https://plus.unsplash.com/premium_photo-1681131451218-2fff13142578?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "Décoration intérieure élégante*",
        subtitle: "Ajoutez une touche de style à votre maison",
        badge: "Tendance",
        button: {
            label: "Voir plus",
            href: "/decor"
        }
    }
];

export default function HeroCarousel() {
    const { t } = useTranslation(); // ✅ Hook react-i18next

    return (
        <div className="relative w-full h-[60vh] overflow-hidden">
            <Swiper
                direction={'horizontal'}
                slidesPerView={1}
                spaceBetween={0}
                mousewheel={true}
                pagination={{ clickable: true }}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                loop={true}
                modules={[Autoplay, Mousewheel, Pagination]}
                className="w-full h-full"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div className="relative w-full h-full">
                            <img
                                src={slide.image}
                                alt={t(slide.title)}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 z-10" />
                            <div className="absolute z-20 inset-0 flex items-end justify-start px-10 pb-20 max-w-7xl mx-auto">
                                <div className="text-white max-w-xl">
                                    <p className="bg-red-600 text-xs inline-block px-3 py-1 font-bold uppercase rounded mb-2">
                                        {t(slide.subtitle)}
                                    </p>
                                    <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
                                        {t(slide.title)}
                                    </h2>
                                    <a
                                        href={slide.button.href}
                                        className="mt-6 inline-block bg-white text-black px-6 py-3 rounded hover:bg-gray-200 transition"
                                    >
                                        {t(slide.button.label)}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
