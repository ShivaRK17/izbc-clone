import React from 'react'
import Carousel from '../components/Home/Carousel'
import { FaCalendar, FaLink } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import PhotoGalleries from '../components/Home/PhotoGalleries'
import VideoGalleries from '../components/Home/VideoGalleries'
import News from '../components/Home/News'
import Marquee from 'react-fast-marquee'

const Home = () => {
  return (
    <div className='container mx-auto'>
        <Carousel/>

        <section className="shadow-lg bg-[#f5f6f7] p-4 mt-[100px] mb-5 py-10">
            <div className="about padding-inner">
                <h5 className='text-center text-black text-xl font-semibold underline underline-offset-10 decoration-[#b3530b]'>India Zambia Relationship</h5>
                <p className='mt-6'>The leaders of Zambian freedom struggle, such as Dr. Kenneth Kaunda, drew inspiration from the leaders of India’s freedom struggle, particularly Mahatma Gandhi. Gandhi continues to inspire and invoke admiration in Zambia and among its leaders, even the younger generation. The warm relations have continued into this century. Over these last several decades, India has come to be seen as a reliable partner and friend and is described by Zambian leaders as an “all weather and time-tested friend”. The relationship continues to be driven by mutual respect and is based in a spirit of partnership for mutual benefit.</p>
            </div>
        </section>

        <section className="shadow-lg bg-[#f5f6f7] mt-[80px] mb-5 flex">
            <div className='w-1/3 p-5 border-r-2 border-black flex flex-col justify-between'>
                <div className='flex flex-col items-center'>
                    <div className='rounded-full bg-[linear-gradient(55deg,_rgb(185,92,5),_rgb(21,104,21))] p-4'>
                        <FaCalendar size={30} color='white'/>
                    </div>
                    <h5 className='text-xl font-semibold my-4 '>
                        Constitution of the Council
                    </h5>
                    <div className='w-[50%] h-1 bg-[#b3530b]'/>
                    <p className='text-justify mt-10 text-sm'>
                        The need for having a representation of the Indian business community in Zambia was envisaged in 2006 when the first Indian Business Council of Zambia (IBCZ) was formed. After having lost some luster after 2015, under the aegis of H.E Mr.Ashok Kumar, Current High Commissioner of India to Zambia efforts were taken in 2022 to revamp the representation under the name India Zambia Business Council (IZBC).
                    </p>
                </div>
                <div className='flex justify-center w-full'>
                    <button className='bg-[linear-gradient(55deg,_rgb(185,92,5),_rgb(21,104,21))] rounded-lg p-3 text-sm font-semibold text-white'>
                        View More
                    </button>
                </div>
            </div>
            <div className='w-1/3 p-5 border-r-2 border-black'>
                <div className='flex flex-col items-center'>
                    <div className='rounded-full bg-[linear-gradient(55deg,_rgb(185,92,5),_rgb(21,104,21))] p-4'>
                        <FaLink size={30} color='white'/>
                    </div>
                    <h5 className='text-xl font-semibold my-4 '>
                        Important Links
                    </h5>
                    <div className='w-[50%] h-1 bg-[#b3530b]'/>
                    <ul className='m-5 text-sm list-[square] marker:text-[1.2rem]'>
                        <li className='my-4'><Link to={'https://www.incredibleindia.org/content/incredible-india-v2/en.html'} target='_blank'>Incredible India</Link></li>    
                        <li className='my-4'><Link to={'https://www.hcizambia.gov.in/'} target='_blank'>Website of Indian High Commission to Zambia</Link></li>    
                    </ul>
                </div>
            </div>
            <div className='w-1/3 p-5 border-r-2 border-black flex flex-col justify-between'>
                <div className='flex flex-col items-center '>
                    <div className='rounded-full bg-[linear-gradient(55deg,_rgb(185,92,5),_rgb(21,104,21))] p-4'>
                        <FaCalendar size={30} color='white'/>
                    </div>
                    <h5 className='text-xl font-semibold my-4 '>
                        Important Events
                    </h5>
                    <div className='w-[50%] h-1 bg-[#b3530b]'/>
                    <ul className='m-5 text-sm list-[square] marker:text-[1.2rem]'>
                        {quickLinks.map((e,ind)=>{
                            return <li key={ind} className='my-4'><Link target='_blank' to={e.url}>{e.title} {e.icons?.map((icon,i)=>{
                                return <span key={i}><img src={icon} alt="" /></span>
                            })}</Link></li>    
                        })} 
                    </ul>
                </div>
                <div className='w-full flex justify-center'>
                    <button className='bg-[linear-gradient(55deg,_rgb(185,92,5),_rgb(21,104,21))] rounded-lg p-3 text-sm font-semibold text-white'>
                        View More
                    </button>
                </div>
            </div>
        </section>

        <PhotoGalleries/>
        <VideoGalleries/>

        <News/>

        <section className="shadow-lg bg-[#f5f6f7] mt-[80px] mb-5 flex flex-col items-center justify-center p-4">
            <p className='text-[#b3530b] font-semibold text-center'>
                Sponsored Advertisements <br /> (Click on relevant logos for more info)
            </p>
            <Marquee autoFill className='mt-5'>
                <div className='m-3'>
                    <Link to={'https://izbc.org/public/assets/pdfs/SBICAPS_CORPORATE_BROCHURE-2023.pdf'} target='_blank'>
                    <img className='h-[140px]' src={'https://izbc.org/public/assets/images/SBICAPS_New_Logo.jpg'} alt="" />
                    </Link>
                </div>
                <div className='m-3'>
                    <Link to={'/'}>
                    <img className='h-[140px]' src={'https://izbc.org/public/assets/images/logo.png'} alt="" />
                    </Link>
                </div>
            </Marquee>
        </section>
    </div>
  )
}

export default Home;


const quickLinks = [
  {
    "title": "First Meeting of IZBC - Review of Indian Budget 2023 & Overview of SBI CAPS",
    "url": "https://izbc.org/events/Bud_get"
  },
  {
    "title": "Zambia makes presentation at the invest madhya pradesh global investors summit",
    "url": "https://izbc.org/events/Zambia-makes-presentation-at-the-invest-madhya-pradesh-global-investors-summit",
    "icons": ["https://izbc.org/public/assets/icons/new.gif"]
  },
  {
    "title": "Inauguration of India Zambia Business Council (IZBC)",
    "url": "https://izbc.org/photo-galleries/inauguration",
    "icons": [
      "https://izbc.org/public/assets/icons/ext-link-icon.gif",
      "https://izbc.org/public/assets/icons/new.gif"
    ]
  },
  {
    "title": "IDY Celebrations Abroad",
    "url": "https://mea.gov.in/mission-post-yoga-16.htm",
    "icons": ["https://izbc.org/public/assets/icons/ext-link-icon.gif"]
  },
  {
    "title": "16th Pravasi Bhartiya Divas (PBD) Convention",
    "url": "https://izbc.org/events/16th-pravasi-bhartiya-divas-convention"
  },
  {
    "title": "Celebration of International Women's Day",
    "url": "https://izbc.org/public/assets/pdfs/events/PR_Final_compressed_23032022.pdf",
    "icons": ["https://izbc.org/public/assets/icons/pdf-icon.gif"]
  },
  {
    "title": "Celebration of ITEC DAY 2022",
    "url": "https://izbc.org/public/assets/pdfs/events/PR_final_compressed_29mar.pdf",
    "icons": ["https://izbc.org/public/assets/icons/pdf-icon.gif"]
  },
  {
    "title": "High Commission of India celebrates 161st Birth Anniversary of Rabindranath Tagore",
    "url": "https://izbc.org/public/assets/pdfs/events/Press_Release_10MAY_22NK_L.pdf",
    "icons": ["https://izbc.org/public/assets/icons/pdf-icon.gif"]
  }
]
