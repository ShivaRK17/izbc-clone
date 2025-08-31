import React, { useState } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const PhotoGalleries = () => {
    const [currIndex, setCurrIndex] = useState(0);
  return (
    <>
    <div>

        <div className='w-full flex flex-col items-center shadow-lg bg-[#f5f6f7] mt-[80px] mb-5 p-5 relative'>
            <div className='flex flex-col text-center items-center'>
                <h5 className='text-xl font-semibold my-4 '>
                        Photo Galleries
                </h5>
                <div className='w-full h-1 bg-[#b3530b]'/>
            </div>
            <div className='flex mt-5'>
                <div className='w-1/2 bg-[#e1dddb] p-4'>
                    <p className='font-semibold'>{photos[currIndex].title}</p>
                    <p className='font-semibold'>{photos[currIndex].date}</p>
                    <p className='text-sm mt-3'>{photos[currIndex].desc}</p>
                    <br />
                    <br />
                    <Link target='_blank' to={photos[currIndex].link} className='bg-[linear-gradient(55deg,_rgb(185,92,5),_rgb(21,104,21))] rounded-lg p-3 text-sm font-semibold text-white'>
                        View More
                    </Link>
                </div>
                <div className='w-1/2'>
                    <img src={photos[currIndex].img} alt="" />
                </div>
            </div>
            <div className='absolute flex bottom-10 left-10'>
                <FaChevronLeft  color={'#bd9a58'} size={30} onClick={()=>setCurrIndex((photos.length + currIndex-1)%photos.length)}/>
                <FaChevronRight color={'#bd9a58'}  size={30} onClick={()=>setCurrIndex((photos.length + currIndex+1)%photos.length)}/>
            </div>
        </div>
    </div>
    <div className='flex justify-center w-full'>
        <Link to={'/photo-galleries'} className='bg-[linear-gradient(55deg,_rgb(185,92,5),_rgb(21,104,21))] rounded-lg p-3 text-sm font-semibold text-white'>
            View More
        </Link>
    </div>
    
    </>
  )
}

export default PhotoGalleries;

const photos = [
  {
    "title": "Inauguration of India Zambia Business Council (IZBC)",
    "date": "Aug 08, 2022",
    "img": "https://izbc.org/public/assets/images/galleries/photos/image_1.jpg",
    "desc": "Hon'ble Mr. Chipoka Mulenga, Minister of Commerce, Trade & Industry, Republic of Zambia inaugurated India Zambia Business Council, a non‑profit org. and expressed hope that IZBC will play an important role in enhancing bilateral trade and investment.",
    "link": "https://izbc.org/photo-galleries/inauguration"
  },
  {
    "title": "IZBC donated Mealie meal to Disaster management and mitigation unit under the office of vice president of Zambia towards drought relief on 19th April 2024",
    "date": "Apr 19, 2024",
    "img": "https://izbc.org/public/assets/images/galleries/photos/Image_1_20_04_2024.jpeg",
    "desc": "",
    "link": "https://izbc.org/photo-galleries/event-april18"
  },
  {
    "title": "IZBC Dinner Event",
    "date": "Apr 18, 2024",
    "img": "https://izbc.org/public/assets/images/galleries/photos/1_IZBC_zambia_apr19.jpeg",
    "desc": "",
    "link": "https://izbc.org/photo-galleries/dinner-event-april18"
  },
  {
    "title": "Republic Day functions at the Indian high commission Lusaka Zambia",
    "date": "Jan 26, 2023",
    "img": "https://izbc.org/public/assets/images/galleries/photos/Lusaka_01_26Jan2023.jpeg",
    "desc": "",
    "link": "https://izbc.org/photo-galleries/74th-republicday"
  },
  {
    "title": "High Commission of India celebrates 76th Independence Day",
    "date": "Aug 15, 2022",
    "img": "https://izbc.org/public/assets/images/galleries/photos/independence2_2022.jpg",
    "desc": "",
    "link": "https://izbc.org/photo-galleries/independence-day"
  },
  {
    "title": "Inauguration of India Zambia Business Council (IZBC)",
    "date": "Aug 08, 2022",
    "img": "https://izbc.org/public/assets/images/galleries/photos/image_1.jpg",
    "desc": "Hon'ble Mr. Chipoka Mulenga, Minister of Commerce, Trade & Industry, Republic of Zambia inaugurated India Zambia Business Council, a non‑profit org. and expressed hope that IZBC will play an important role in enhancing bilateral trade and investment.",
    "link": "https://izbc.org/photo-galleries/inauguration"
  },
  {
    "title": "IZBC donated Mealie meal to Disaster management and mitigation unit under the office of vice president of Zambia towards drought relief on 19th April 2024",
    "date": "Apr 19, 2024",
    "img": "https://izbc.org/public/assets/images/galleries/photos/Image_1_20_04_2024.jpeg",
    "desc": "",
    "link": "https://izbc.org/photo-galleries/event-april18"
  }
]
