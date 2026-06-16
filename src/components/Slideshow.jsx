import { useState, useEffect } from 'react';
import foto1 from '../assets/foto1.png';
import foto2 from '../assets/foto2.png';
import foto3 from '../assets/foto3.png';

const images = [foto1, foto2, foto3];

export default function Slideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-center items-center py-10">
      <img 
        src={images[currentIndex]} 
        alt="Slideshow" 
        className="w-64 h-64 object-cover rounded-xl shadow-lg transition-opacity duration-500" 
      />
    </div>
  );
}
