



import PageHeading from '../components/PageHeading';
import { FiUsers } from 'react-icons/fi';

const employees = [
  {
    name: 'Cathy White',
    email: 'cathy.white@org.com',
    title: 'Sr. Software Engineer',
    department: 'Technology',
    location: 'New York, USA (EST)',
    initials: 'CW',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    name: 'Ravi Desai',
    email: 'ravi.desai@org.com',
    title: 'Lead UX Designer',
    department: 'Marketing',
    location: 'Mumbai, India (IST)',
    initials: 'RD',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    name: 'Sarah Lee',
    email: 'sarah.lee@org.com',
    title: 'Finance Controller',
    department: 'Finance',
    location: 'London, UK (GMT)',
    initials: 'SL',
    color: 'bg-red-100 text-red-600',
  },
];

const EmployeeDirectory = () => {
  const pageData = {
    icon: <FiUsers size={32} />, // Users icon for directory
    title: 'Employee Directory',
    subtitle: 'Find and connect with people across the organization.',
    bgColor: 'bg-green-100',
    textColor: 'text-green-600',
  };

  return (
    <div className="flex min-h-screen">
      <main className="flex-1 px-8 py-8">
        <div className="max-w-7xl mx-auto">
          
            <PageHeading pageData={pageData} />
            <input
              type="text"
              placeholder="Search by name, department, or role..."
              className="w-full rounded-lg border border-base-300 px-4 py-2 mt-4 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          <div className="rounded-xl border border-base-300 p-0 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-gray-500 text-xs uppercase">
                  <th className="px-6 py-3 text-left">Name</th>
                  <th className="px-6 py-3 text-left">Title</th>
                  <th className="px-6 py-3 text-left">Department</th>
                  <th className="px-6 py-3 text-left">Location</th>
                  <th className="px-6 py-3 text-left">Contact</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp, idx) => (
                  <tr key={emp.email} className={idx % 2 === 0 ? '' : ''}>
                    <td className="px-6 py-4 flex items-center gap-3">
                      <span className={`inline-flex items-center justify-center h-9 w-9 rounded-full font-semibold text-base ${emp.color}`}>{emp.initials}</span>
                      <div>
                        <div className="font-semibold">{emp.name}</div>
                        <div className="text-gray-500 text-xs">{emp.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">{emp.title}</td>
                    <td className="px-6 py-4">{emp.department}</td>
                    <td className="px-6 py-4">{emp.location}</td>
                    <td className="px-6 py-4">
                      <a href="#" className="text-indigo-600 font-semibold hover:underline">View Profile</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default EmployeeDirectory
