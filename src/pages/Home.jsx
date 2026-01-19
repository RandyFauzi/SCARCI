import React from 'react';
import Hero from '../components/Hero';
import Culture from '../components/Culture';
import Catalog from '../components/Catalog';
import Lifestyle from '../components/Lifestyle';
import Gallery from '../components/Gallery';

export default function Home() {
    return (
        <>
            <Hero />
            <Culture />
            <Gallery />
            <Catalog />
            <Lifestyle />
        </>
    );
}
