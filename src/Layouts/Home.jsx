import React from 'react';
import Navbar from '../components/Navbar';
import Slider from '../components/Slider';
import Footer from '../components/Footer';
import MustWatchMovie from '../components/MustWatchMovie';
import MovieGallary from '../components/MovieGallary';
import { Toaster } from 'react-hot-toast';

const Home = () => {
    return (
        <div className='flex flex-col min-h-screen'>
            <Navbar></Navbar>

            <main className='min-h-[calc(100vh-320px)]'>
                <Slider></Slider>
               <MovieGallary></MovieGallary>
               <Toaster position="top-center" reverseOrder={false}></Toaster>
            </main>

            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default Home;