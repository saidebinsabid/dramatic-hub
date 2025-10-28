import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Slider from '../components/Slider';
import Footer from '../components/Footer';
import MovieGallary from '../components/MovieGallary';
import { Toaster } from 'react-hot-toast';
import MovieMustGallary from '../components/MovieMustGallary';

const Home = () => {
    const [searchText, setSearchText] = useState("");
    return (
        <div className='flex flex-col min-h-screen'>
            <Navbar searchText={searchText} setSearchText={setSearchText} ></Navbar>

            <main className='min-h-[calc(100vh-320px)]'>
                <Slider></Slider>
               <MovieGallary></MovieGallary>
               <MovieMustGallary searchText={searchText} />
               <Toaster position="top-right" reverseOrder={false}></Toaster>
            </main>

            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default Home;