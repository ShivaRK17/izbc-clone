import React, { useEffect, useState } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const carouselItems = [
  {
    "img": "https://izbc.org/public/assets/images//sliders/71b.jpg",
    "desc": "Sri Harmandir Sahib : The Golden Temple is a gurdwara located in the city of Amritsar, Punjab, India",
    "date": ""
  },
  {
    "img": "https://izbc.org/public/assets/images//sliders/71.jpg",
    "desc": "Thanjavur painting : A classical South Indian painting style, which was inaugurated from the town of Thanjavur (anglicized as Tanjore) in Tamil Nadu",
    "date": ""
  },
  {
    "img": "https://izbc.org/public/assets/images//sliders/71c.jpg",
    "desc": "The Golden City of Jaisalmer in Rajasthan : Situated in the heart of the Thar desert in Rajasthan, Jaisalmer city built on the foundation of yellow sandstone, justifies its tag as the 'Golden City' of India",
    "date": ""
  },
  {
    "img": "https://izbc.org/public/assets/images//sliders/71e.jpg",
    "desc": "Enormous, enigmatic, exquisite, ancient, and classic - these are the words that perfectly describe Mecca Masjid in Hyderabad, India. The Masjid is a jewel of Islamic architecture, a precious reminiscent of the glorious Nizam Shahi (Qutub Shahi Dynasty) and a pilgrimage site for the followers of Islam from across the globe",
    "date": ""
  },
  {
    "img": "https://izbc.org/public/assets/images//sliders/71f.jpg",
    "desc": "The Gateway of India : An arch-monument built in the early 20th century in the city of Mumbai, India",
    "date": ""
  },
  {
    "img": "https://izbc.org/public/assets/images//sliders/71g.jpg",
    "desc": "The Red Fort or Lal Qila : Historic fort in Old Delhi, Delhi in India that served as the main residence of the Mughal Emperors. Emperor Shah Jahan commissioned construction of the Red Fort on 12 May 1638, when he decided to shift his capital from Agra to Delhi",
    "date": ""
  },
  {
    "img": "https://izbc.org/public/assets/images//sliders/71d.jpg",
    "desc": "The Mysore Palace, also known as Amba Vilas Palace, is a historical palace and a royal residence. It is located in Mysore, Karnataka",
    "date": ""
  },
  {
    "img": "https://izbc.org/public/assets/images//sliders/falls.jpg",
    "desc": "A natural landscape is the original landscape that exists before it is acted upon by human culture. The natural landscape and the cultural landscape are separate parts of the landscape",
    "date": ""
  },
  {
    "img": "https://izbc.org/public/assets/images//sliders/306c.jpg",
    "desc": "India-Zambia technological development",
    "date": ""
  },
  {
    "img": "https://izbc.org/public/assets/images//sliders/306b.jpg",
    "desc": "The Taj Mahal a marvel on marble was built by the Mughal Emperor Shah Jahan in commemoration of his favourite wife, Empress Mumtaz Mahal. The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in the Indian city of Agra.",
    "date": ""
  },
  {
    "img": "https://izbc.org/public/assets/images//sliders/306a.jpg",
    "desc": "African lions have been admired throughout history for as symbols of courage and strength. These iconic animals have powerful bodies—in the cat family, they’re second in size only to tigers—and roars that can be heard from five miles away.",
    "date": ""
  },
  {
    "img": "https://izbc.org/public/assets/images//sliders/hci_lusaka_2.jpg",
    "desc": "High Commissioner H. E. Mr. Ashok Kumar addressing the gathering during celebration of 161st Birth Anniversary of Rabindranath Tagore",
    "date": "May 09, 2022"
  },
  {
    "img": "https://izbc.org/public/assets/images//sliders/hci_lusaka.jpg",
    "desc": "High Commissioner Shri Ashok Kumar paid a courtesy call on H. E. Hakainde Hichilema, President of Republic of Zambia",
    "date": "Jun 02, 2022"
  }
]




const Carousel = () => {
    const [currItem, setCurrItem] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
        setCurrItem((prevItem) => (prevItem + 1) % carouselItems.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [carouselItems.length]);
  
  return (
    <>
        <div className='w-full relative'>
            <img className='w-full' src={carouselItems[currItem].img} alt="" />
            <div className='w-[95%] absolute bg-[linear-gradient(55deg,_rgb(185,92,5),_rgb(21,104,21))] left-1/2 rounded-lg translate-x-[-50%] bottom-0 translate-y-[50%] p-4 text-white'>
                <div className='w-full h-full relative'>
                    <p className='text-sm'>{carouselItems[currItem].desc}</p>
                    <div className='absolute flex top-0 translate-x-[5px] translate-y-[-10px] right-0'>
                        <FaChevronLeft size={20} onClick={()=>setCurrItem((carouselItems.length + currItem-1)%carouselItems.length)}/>
                        <FaChevronRight size={20} onClick={()=>setCurrItem((carouselItems.length + currItem+1)%carouselItems.length)}/>
                    </div>
                </div>
                
            </div>
        </div>
    </>
  )
}

export default Carousel