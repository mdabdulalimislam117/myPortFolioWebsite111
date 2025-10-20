import React from "react";
 
import Map from "../components/Map";
import ReactPlayer from "react-player";
import {
  MediaController,
  MediaControlBar,
  MediaTimeRange,
  MediaTimeDisplay,
  MediaVolumeRange,
  MediaPlaybackRateButton,
  MediaPlayButton,
  MediaSeekBackwardButton,
  MediaSeekForwardButton,
  MediaMuteButton,
  MediaFullscreenButton,
} from "media-chrome/react";

import { useAuth } from "../hooks/useAuth";
import HomeSection from "../components/HomeSection";
import SkillsSection from "../components/sections/SkillSection";
import { ProjectSection } from "../components/sections/ProjectSection";
import JourneySection from "../components/sections/JourneySection";
import ContactSection from "../components/sections/ContactSection";
import About from "../components/sections/About";
 


const Home = () => {

    const {currentUser} = useAuth();
    console.log(currentUser);
  return (
    <>
       <HomeSection />
       <About />
       <SkillsSection />
       <ProjectSection />
       <JourneySection />
       <ContactSection />
    </>
  );
};

export default Home;
