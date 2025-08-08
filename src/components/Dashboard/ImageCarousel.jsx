import { useEffect, useState } from 'react'; 
import Slider from 'react-slick';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';


const images = [
  'public/vdart_office_team.png',
  'public/vdart_image.jpg',
  'public/vdart_placeholder.jpg',
  'public/vdart_join_july35.jpg'
];

const captions = [
  'Welcome to Launchpad!',
  'Discover new features.',
  'Stay tuned for updates.',
  'Need more updates?',
];

const ArrowButton = ({ onClick, direction }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={direction === 'next' ? 'Next' : 'Previous'}
    className={`absolute bottom-30 ${direction === 'next' ? 'right-0' : 'left-0'} h-full w-12 md:w-16 z-10 flex items-center justify-center transition-opacity duration-200 opacity-0 group-hover:opacity-100 focus:outline-none`}
    style={{
      background: direction === 'next'
        ? 'linear-gradient(to left, rgba(0,0,0,0.5) 5%, rgba(0,0,0,0) 100%)'
        : 'linear-gradient(to right, rgba(0,0,0,0.5) 5%, rgba(0,0,0,0) 100%)',
      borderRadius: direction === 'next' ? '0 0.75rem 0.75rem 0' : '0.75rem 0 0 0.75rem',
      boxShadow: '0 0 16px 0 rgba(0,0,0,0.08)',
    }}
  >
    {direction === 'next' ? <FiChevronRight size={32} className="text-gray-100" /> : <FiChevronLeft size={32} className="text-gray-100" />}
  </button>
);

const ImageCarousel = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  function handleImageAfterChange(index) {
    console.log('onAfterChange fired! New slide index:', index);
    setCurrentSlideIndex(index);
  }

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 10000,
    nextArrow: <ArrowButton direction="next" />,
    prevArrow: <ArrowButton direction="prev" />,

    appendDots: dots => (
      <div className="absolute bottom-0 left-0 right-0 py-2.5">
        <ul className="flex justify-center gap-2 md:gap-3 lg:gap-4 m-0 p-0 list-none">
          {dots}
        </ul>
      </div>
    ),

    customPaging: i => (
      <button
        className={`w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 rounded-full focus:outline-none border-2 border-transparent transition-all
          ${i === currentSlideIndex ? 'bg-blue-600 border-blue-600' : 'bg-gray-300 hover:border-blue-500'}`}
        aria-label={`Go to image ${i + 1}`}
      />
    ),
    
    beforeChange: (index) => handleImageAfterChange(index),
  };
  

  return (
    <div className="flex flex-col items-center my-2 px-6 rounded-md">
      <div className="relative w-full max-w-2xl h-[280px] md:h-[340px] lg:h-[400px] overflow-hidden rounded-md group border border-gray-200">
        <Slider {...settings}>
          {images.map((img, idx) => (
            <div key={idx} className="w-full h-full flex items-center justify-center bg-base-200">
              <img
                src={img}
                alt={`carousel-${idx}`}
                className="max-w-full max-h-full object-contain rounded-md shadow-md bg-base-200"
                draggable={false}
              />
            </div>
          ))}
        </Slider>
      </div>

      <div className="text-center text-sm md:text-md font-semibold mt-4 min-h-[2rem] text-base-900">
        {captions[currentSlideIndex]}
      </div>
    </div>
  );
};

export default ImageCarousel;