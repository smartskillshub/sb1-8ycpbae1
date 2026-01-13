import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { ImageSlider } from './components/ImageSlider';
import { Expertise } from './components/Expertise';
import { Brands } from './components/Brands';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <ImageSlider />
      <Expertise />
      <Brands />
      <Footer />
    </div>
  );
}
