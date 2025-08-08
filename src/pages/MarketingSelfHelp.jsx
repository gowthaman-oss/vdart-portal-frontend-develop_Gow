



import PageHeading from "../components/PageHeading"
import PageItemCard from "../components/PageItemCard"
import { FiBookOpen, FiUploadCloud, FiArrowUpCircle, FiGlobe } from 'react-icons/fi';





const mockData = [
  {
    icon: <FiBookOpen size={28} />, // Brand Guidelines
    title: "Brand Guidelines",
    description: "Access our official brand guidelines, logo usage, and color palettes for all marketing materials.",
    linkText: "View Guidelines",
    linkHref: "#"
  },
  {
    icon: <FiUploadCloud size={28} />, // Campaign Templates
    title: "Campaign Templates",
    description: "Download ready-to-use templates for email, social media, and print campaigns.",
    linkText: "Browse Templates",
    linkHref: "#"
  },
  {
    icon: <FiArrowUpCircle size={28} />, // Social Media Assets
    title: "Social Media Assets",
    description: "Find approved images, banners, and post formats for all social platforms.",
    linkText: "Get Assets",
    linkHref: "#"
  },
  {
    icon: <FiGlobe size={28} />, // Website Resources
    title: "Website Resources",
    description: "Download web banners, landing page templates, and digital guidelines.",
    linkText: "Explore Resources",
    linkHref: "#"
  }
];

const MarketingSelfHelp = () => {
  const pageData = {
    icon: <FiGlobe size={32} />, // Up arrow for marketing heading
    title: 'Marketing Self-Help Center',
    subtitle: 'Find marketing resources, brand assets, and campaign guidelines.',
    bgColor: 'bg-pink-100',
    textColor: 'text-pink-600',
  };


  return (
    <div className="flex min-h-screen">

      <main className="flex-1 px-8 py-8">
        <div className="max-w-7xl mx-auto">

          <PageHeading pageData={pageData} />
          
          <div className="mt-4 grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-8 col-span-2 max-h-[300px]">
                {mockData.map((item, idx) => (
                <PageItemCard key={item.title} {...item} />
                ))}
            </div>
            
            <section className="bg-blue-50 rounded-xl shadow p-3 flex flex-col items-center justify-start min-h-[260px]">
                <div className="w-full flex flex-col items-center justify-center">
                    <img src="https://www.vdart.com/wp-content/uploads/2020/02/vdart.svg" alt="VDart LinkedIn" className="w-12 h-12 mb-1 mt-1" />
                    <div className="text-base font-bold text-blue-800 mb-0.5">Follow VDart on LinkedIn</div>
                    <div className="text-blue-700 text-xs mb-2 text-center">Latest news and insights from VDart.</div>
                    <a href="https://www.linkedin.com/company/vdart/" target="_blank" rel="noopener noreferrer" className="bg-blue-700 text-white px-3 py-1.5 rounded font-medium text-sm hover:bg-blue-800 mb-2">Visit LinkedIn</a>
                    <div className="w-full flex justify-center">
                      <iframe src="https://www.linkedin.com/embed/feed/update/urn:li:activity:7354139728545304578" height="700" width="350" frameBorder="0" allowFullScreen="" title="VDart LinkedIn Post" className="rounded-lg"></iframe>
                    </div>
                </div>
            </section>
          </div>
          
        </div>
      </main>
    </div>
  )
}

export default MarketingSelfHelp
