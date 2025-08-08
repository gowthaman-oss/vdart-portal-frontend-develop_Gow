


import PageItemCard from '../components/PageItemCard';
import PageHeading from '../components/PageHeading';
import { FiMonitor, FiFileText, FiHelpCircle, FiKey, FiMail } from 'react-icons/fi';

const ITSelfHelp = () => {
  const pageData = {
    icon: <FiMonitor size={32} />, // Monitor icon for IT page heading
    title: 'IT Self-Help Center',
    subtitle: 'Find IT support, forms, and answers to your IT questions.',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-600',
  };

  return (
    <div className="flex min-h-screen">
      <main className="flex-1 px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <PageHeading pageData={pageData} />

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PageItemCard
              icon={<FiFileText size={28} />} // IT Policies
              title="IT Policies"
              description="Access official IT policies, security guidelines, and best practices."
              linkText="View IT Policies"
              linkHref="#"
            />
            <PageItemCard
              icon={<FiHelpCircle size={28} />} // IT FAQs
              title="IT FAQs"
              description="Get quick answers to frequently asked IT questions about devices, access, and troubleshooting."
              linkText="Browse IT FAQs"
              linkHref="#"
            />
            <PageItemCard
              icon={<FiKey size={28} />} // System Access
              title="System Access"
              description="Request or manage access to company systems, email, and applications."
              linkText="Manage Access"
              linkHref="#"
            />
            <PageItemCard
              icon={<FiMonitor size={28} />} // Device Support
              title="Device Support"
              description="Find support for laptops, desktops, mobile devices, and peripherals."
              linkText="Get Device Support"
              linkHref="#"
            />
            <PageItemCard
              icon={<FiMail size={28} />} // Contact IT
              title="Contact IT"
              description="Need help? Use this form to contact the IT support team directly."
              linkText="Contact IT"
              linkHref="#"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default ITSelfHelp
