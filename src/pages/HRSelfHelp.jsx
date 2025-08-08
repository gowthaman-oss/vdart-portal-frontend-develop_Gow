
import PageItemCard from '../components/PageItemCard'
import PageHeading from '../components/PageHeading'
import { FiUser, FiFileText, FiHelpCircle, FiCalendar, FiHeart, FiMail } from 'react-icons/fi';


const HRSelfHelp = () => {
  const pageData = {
    icon: <FiUser size={32} />, // User icon for page heading
    title: 'HR Self-Help Center',
    subtitle: 'Find policies, forms, and answers to your HR questions.',
    bgColor: 'bg-indigo-100',
    textColor: 'text-indigo-600',
  };

  return (
    <div className="flex min-h-screen">
      <main className="flex-1 px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <PageHeading pageData={pageData} />

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PageItemCard
              icon={<FiFileText size={28} />} // HR Policies
              title="HR Policies"
              description="Access official company policies on work from home, code of conduct, and more."
              linkText="View Policies"
              linkHref="#"
            />
            <PageItemCard
              icon={<FiHelpCircle size={28} />} // FAQs
              title="FAQs"
              description="Get quick answers to frequently asked questions about payroll, benefits, and leave."
              linkText="Browse FAQs"
              linkHref="#"
            />
            <PageItemCard
              icon={<FiCalendar size={28} />} // Holidays List
              title="Holidays List"
              description="View the official holiday calendar for your geography (US, India, UK, etc.)."
              linkText="See Calendars"
              linkHref="#"
            />
            <PageItemCard
              icon={<FiHeart size={28} />} // Medical Insurance
              title="Medical Insurance"
              description="Find your insurance provider contact, plan details, and claim procedures."
              linkText="Get Details"
              linkHref="#"
            />
            <PageItemCard
              icon={<FiMail size={28} />} // Email HR
              title="Email HR"
              description="Have a specific question? Use this form to contact the HR department directly."
              linkText="Contact HR"
              linkHref="#"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default HRSelfHelp
