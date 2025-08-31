import React from 'react'
import Marquee from 'react-fast-marquee';
import { Link } from 'react-router-dom';

const News = () => {
    return (
        <>
            <div className='w-full flex items-center shadow-lg bg-[#f5f6f7] mt-[80px] mb-5 p-5 relative'>
                <div className='w-1/2'>
                    <div className='flex flex-col text-center items-center'>
                        <h5 className='text-xl font-semibold my-4 '>
                            India News
                        </h5>
                    </div>
                    <div className="overflow-hidden h-[300px] relative">
                        <div className="animate-scroll-up space-y-4">
                            {indiaNews.map((item, index) => (
                                <div key={index} className="bg-[#e1dddb] text-[#b3530b] p-3 rounded-lg font-semibold m-1">
                                    <p>{item.title}</p>
                                    <p>{item.newsTime}</p>
                                    <Link
                                        target="_blank"
                                        to={item.source}
                                        className="inline-block bg-gradient-to-r from-orange-700 to-green-800 rounded-lg p-2 mt-2 text-sm text-white"
                                    >
                                        Source Link
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
                <div className='w-1/2'>
                    <div className='flex flex-col text-center items-center'>
                        <h5 className='text-xl font-semibold my-4 '>
                            Zambia News
                        </h5>
                    </div>
                    <div className="overflow-hidden h-[300px] relative">
                        <div className="animate-scroll-up space-y-4">
                            {zambiaNews.map((item, index) => (
                                <div key={index} className="bg-[#e1dddb] text-[#b3530b] p-3 rounded-lg font-semibold m-1">
                                    <p>{item.title}</p>
                                    <p>{item.newsTime}</p>
                                    <Link
                                        target="_blank"
                                        to={item.source}
                                        className="inline-block bg-gradient-to-r from-orange-700 to-green-800 rounded-lg p-2 mt-2 text-sm text-white"
                                    >
                                        Source Link
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default News;


const indiaNews = [
    {
        "title": "How tax officials pulled off the ‘mammoth’ task of pruning and simplifying the Income Tax Act in 6 months",
        "newsTime": "Aug 31, 2025 09:56 AM",
        "source": "https://www.thehindu.com/business/how-tax-officials-pulled-off-the-mammoth-task-of-pruning-simplifying-the-income-tax-act-in-6-months/article69996068.ece"
    },
    {
        "title": "Government readying ‘action plan’ to help exporters manage liquidity crunch and maintain order levels",
        "newsTime": "Aug 31, 2025 07:39 AM",
        "source": "https://www.thehindu.com/business/government-readying-action-plan-to-help-exporters-manage-liquidity-crunch-maintain-order-levels/article69995905.ece"
    },
    {
        "title": "Clarity on GST rates at the earliest to help regain sales momentum in festive season: Luxury carmakers",
        "newsTime": "Aug 31, 2025 06:42 AM",
        "source": "https://www.thehindu.com/business/clarity-on-gst-rates-at-the-earliest-to-help-regain-sales-momentum-in-festive-season-luxury-carmakers/article69995837.ece"
    },
    {
        "title": "Shivashrit Foods set to debut on NSE Emerge",
        "newsTime": "Aug 31, 2025 05:34 AM",
        "source": "https://www.thehindu.com/business/Industry/shivashrit-foods-set-to-debut-on-nse-emerge/article69993261.ece"
    },
    {
        "title": "India Inc in ‘cosy, comfort zone’ courtesy large local market, not venturing out globally: Goyal",
        "newsTime": "Aug 31, 2025 12:37 AM",
        "source": "https://www.thehindu.com/business/Industry/india-inc-in-cosy-comfort-zone-courtesy-large-local-market-not-venturing-out-globally-goyal/article69995528.ece"
    },
    {
        "title": "BoB holds mega camp in Bengaluru under financial inclusion drive",
        "newsTime": "Aug 30, 2025 04:35 PM",
        "source": "https://www.thehindu.com/business/bob-holds-mega-camp-in-bengaluru-under-financial-inclusion-drive/article69993002.ece"
    },
    {
        "title": "E20 fuel safe for use in all running vehicles, says ARAI",
        "newsTime": "Aug 30, 2025 04:05 PM",
        "source": "https://www.thehindu.com/business/Industry/e20-fuel-safe-for-use-on-all-running-vehicle-types-assure-carmakers-oil-companys/article69993952.ece"
    },
    {
        "title": "WQIA seeks 5% GST slab for water purifiers, filters, services",
        "newsTime": "Aug 30, 2025 03:44 PM",
        "source": "https://www.thehindu.com/business/wqia-seeks-5-gst-slab-for-water-purifiers-filters-services/article69994059.ece"
    },
    {
        "title": "Retain existing GST slab of 5% for all electric cars, urges BMW India CEO Brar",
        "newsTime": "Aug 30, 2025 02:53 PM",
        "source": "https://www.thehindu.com/business/retain-existing-gst-slab-of-5-for-all-electric-cars-urges-bmw-india-ceo-brar/article69993379.ece"
    },
    {
        "title": "Indian economy to sustain high growth momentum in coming quarters: CEA Nageswaran",
        "newsTime": "Aug 30, 2025 02:04 PM",
        "source": "https://www.thehindu.com/business/Economy/cea-nageswaran-indian-economy-to-sustain-high-growth-us-tariffs/article69993473.ece"
    }
]

const zambiaNews = [
  {
    "title": "Gavi Expands U.S.$ 28 Million Health Facility Solarisation Project With Inauguration of First Facility in Zambia",
    "newsTime": "Aug 26, 2025 05:03 AM",
    "source": "https://allafrica.com/stories/202508260030.html"
  },
  {
    "title": "Remarks At the Opening Session of the 75th Session of the Who Regional Committee for Africa (RC75) Lusaka, Zambia",
    "newsTime": "Aug 26, 2025 04:47 AM",
    "source": "https://allafrica.com/stories/202508260002.html"
  },
  {
    "title": "Amid Worsening Droughts and Crop Failure, Zambians Call for Collective Climate Action",
    "newsTime": "Aug 25, 2025 12:11 PM",
    "source": "https://allafrica.com/stories/202508250407.html"
  },
  {
    "title": "Kenya Edge Pass Zambia to Seal Top Spot At CHAN 2024",
    "newsTime": "Aug 20, 2025 04:43 PM",
    "source": "https://allafrica.com/stories/202508200726.html"
  },
  {
    "title": "Child Miners Risk Death in Zambia's Copper Pits",
    "newsTime": "Aug 18, 2025 11:03 AM",
    "source": "https://allafrica.com/stories/202508180367.html"
  }
]
