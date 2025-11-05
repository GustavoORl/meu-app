import React from "react";
import Header from "../components/Header";
import "../styles/Landing.css";
import HeroSection from "../components/HeroSection";
import FeatureSection from "../components/FeatureSection";
import AboutSection from "../components/AboutSection";


function Landing() {

    return (
        <div className="landing-page">
            <div className="landing-container">
                <HeroSection>
                </HeroSection>
            </div>
            <FeatureSection></FeatureSection>
            <AboutSection></AboutSection>
            







        </div>
    )

}

export default Landing;