import React from 'react';
import Carousel from '@/Components/Carousel';
import AppLayout from '@/Layouts/AppLayout';
import { Head, Link } from '@inertiajs/react';
import carouselImages from '@/Data/CarouselImages';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import HeroCarousel from "@/Components/HeroCarousel";
import CategoryGrid from './Home/CategoryGrid.jsx';
import Bestsellers from '@/Components/Bestsellers.jsx';
import Discovery from "@/Pages/Home/Discovery.jsx";
import ChatWidget from '@/Components/Chatbot/ChatWidget.jsx';



export default function Home() {
    return (
        <AppLayout>
            <Head title="Accueil" />

            {/* Hero section */}
            <HeroCarousel />
            {/* Carousel section */}
            <CategoryGrid />
            {/* Bestsellers section */}
            <Bestsellers />
            {/* Discovery section */}
            <Discovery />

            {/* ✅ Chatbot visible uniquement sur la page d'accueil */}
            <ChatWidget />
        </AppLayout>
    );
}

