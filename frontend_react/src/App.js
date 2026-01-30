import React from "react";

import {
    About,
    Contact,
    Header,
    Skills,
    Work,
    Education,
    Certifications,
    Experience,
    BlogSection,

} from "./container";

import {
    Navbar,
} from "./components";
import { ThemeProvider } from "./context/ThemeContext";
import "./App.scss";

const App = () => {
    return (
        <ThemeProvider>
            <div className="app">
                <Navbar />
                <div id="home">
                    <Header />
                </div>
                <div id="about">
                    <About />
                </div>
                <div id="work">
                    <Work />
                </div>
                <div id="experience">
                    <Experience />
                </div>
                <div id="skills">
                    <Skills />
                </div>
                <div id="blog">
                    <BlogSection/>
                </div>
                <div id="certifications">
                    <Certifications />
                </div>
                <div id="education">
                    <Education />
                </div>
                <div id="contact">
                    <Contact />
                </div>
            </div>
        </ThemeProvider>
    );
};

export default App;
