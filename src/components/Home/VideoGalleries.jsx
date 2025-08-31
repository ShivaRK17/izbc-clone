import React, { useState } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const VideoGalleries = () => {
    const [currIndex, setCurrIndex] = useState(0);
  return (
    <>
    <div>

        <div className='w-full flex flex-col items-center shadow-lg bg-[#f5f6f7] mt-[80px] mb-5 p-5 relative'>
            <div className='flex flex-col text-center items-center'>
                <h5 className='text-xl font-semibold my-4 '>
                        Video Galleries
                </h5>
                <div className='w-full h-1 bg-[#b3530b]'/>
            </div>
            <div className='w-full flex mt-5'>
                <div className='w-1/2 bg-[#e1dddb] p-4'>
                    <p className='font-semibold'>{videos[currIndex].title}</p>
                    <p className='font-semibold'>{videos[currIndex].date}</p>
                    <p className='text-sm mt-3'>{videos[currIndex].desc}</p>
                    <br />
                    <br />
                    <Link target='_blank' to={videos[currIndex].link} className='bg-[linear-gradient(55deg,_rgb(185,92,5),_rgb(21,104,21))] rounded-lg p-3 text-sm font-semibold text-white'>
                        View More
                    </Link>
                </div>
                <div className='w-1/2'>
                    {/* <img src={videos[currIndex].v} alt="" /> */}
                    <embed height={300} width={500} src={videos[currIndex].video} type="" />
                </div>
            </div>
            <div className='absolute flex bottom-10 left-10'>
                <FaChevronLeft  color={'#bd9a58'} size={30} onClick={()=>setCurrIndex((videos.length + currIndex-1)%videos.length)}/>
                <FaChevronRight color={'#bd9a58'}  size={30} onClick={()=>setCurrIndex((videos.length + currIndex+1)%videos.length)}/>
            </div>
        </div>
    </div>
    <div className='flex justify-center w-full'>
        <Link to={'/video-galleries'} className='bg-[linear-gradient(55deg,_rgb(185,92,5),_rgb(21,104,21))] rounded-lg p-3 text-sm font-semibold text-white'>
            View More
        </Link>
    </div>
    
    </>
  )
}

export default VideoGalleries;

const videos = [
  {
    "title": "Pariksha Pe Charcha 2022",
    "date": "Apr 01, 2022",
    "video": "https://www.youtube.com/embed/LO3jZcDe8VA",
    "desc": "",
    "link": "https://izbc.org/video-galleries/pariksha-pe-charcha-2022"
  },
  {
    "title": "Presentation by HC Mr. Ashok Kumar on 'Cooperative Model of Economic Development & Empowerment",
    "date": "May 31, 2022",
    "video": "https://www.youtube.com/embed/JlxZtgEDDEA",
    "desc": "Presentation by HC Mr. Ashok Kumar on 'Cooperative Model of Economic Development & Empowerment at Lusaka Business Indaba and Expo on 27 May 2022",
    "link": "https://izbc.org/video-galleries/presentation-cooperative-model-of-economic-development-empowerment"
  }
]
