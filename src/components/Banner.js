import React from 'react';

import image2 from '../assets/image2.jpg';

const Banner = () => {
  const images = [
    image2,
    
  ];

  return (
    <div className="my-6">
      <div className="overflow-hidden rounded-lg shadow-lg">
        {images.map((img, i) => (
          <img key={i} src={img} alt={`banner-${i}`} className="w-full h-94 object-cover"/>
        ))}
      </div>
    </div>
  );
};

export default Banner;
