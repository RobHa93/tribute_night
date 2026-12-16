import Hero from '../components/home/Hero';
import CinematicHero from '../components/home/cinematic/CinematicHero';
import { ENABLE_CINEMATIC_HERO } from '../components/home/cinematic/animationConfig';
import Programm from '../components/home/Programm';
import WarumTributeNight from '../components/home/WarumTributeNight';
import GutZuWissen from '../components/home/GutZuWissen';
import Impressionen from '../components/home/Impressionen';
import { usePageTitle } from '../hooks/usePageTitle';

const Home = () => {
  usePageTitle();

  return (
    <>
      {ENABLE_CINEMATIC_HERO ? <CinematicHero /> : <Hero />}
      <Programm />
      <WarumTributeNight />
      <GutZuWissen />
      <Impressionen />
    </>
  );
};

export default Home;
