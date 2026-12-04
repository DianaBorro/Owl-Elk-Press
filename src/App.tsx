import './App.css';
import Header from './Components/Header';
import HeroChamber from "./Components/HeroChamber.tsx";
import About from "./Components/About.tsx";
import Bookshelf from "./Components/Bookshelf.tsx";
import Author from "./Components/Author.tsx";
/*import {useEffect, useState} from "react";
import {NovelNestBanner} from "./Components/NovelNestBanner.tsx";
import {NovelNestDashboard} from "./Components/NovelNestDashboard.tsx";*/

function App() {
    /* useEffect(() => {
        const today = new Date();
        const month = today.getMonth();
        
        if (month >= 8 && month <= 10) {
            document.body.setAttribute('data-theme', 'autumn');
        } else {
            document.body.setAttribute('data-theme', 'default');
        }
    }, []);

    const [currentPath, setCurrentPath] = useState<string>(window.location.pathname);
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(!!localStorage.getItem('novel_nest_token'));

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const token = params.get('token');

        if (token) {
            localStorage.setItem('novel_nest_token', token);
            setIsLoggedIn(true);
            window.history.replaceState({}, document.title, window.location.pathname);
        }

        const handlePopState = () => {
            setCurrentPath(window.location.pathname);
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    const navigateTo = (path: string) => {
        window.history.pushState({}, '', path);
        setCurrentPath(path);
    };*/
    
    return (
        <div className="site-container">
            <Header />
            
            {/*{currentPath === '/novelnest' ? (
                <NovelNestDashboard isLoggedIn={isLoggedIn} navigateTo={navigateTo} />
            ) : (
                <NovelNestBanner/>)};*/}
                <HeroChamber />
            <main className="main-content">
                <About />
                <Bookshelf />
                <Author />
            </main>
            
            <footer id="contact" className="site-footer">
                <div className="footer-content">
                    <p>&copy; {new Date().getFullYear()} Owl & Elk Press. All rights reserved.</p>
                    <p>Inquiries: <a href="mailto:dianaforwriting@gmail.com">dianaforwriting@gmail.com</a></p>
                </div>
            </footer>
        </div>
    );
}

export default App;
