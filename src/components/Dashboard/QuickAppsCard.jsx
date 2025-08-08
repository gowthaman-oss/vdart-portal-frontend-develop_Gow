import { FiGrid } from "react-icons/fi";
import { Link } from "react-router-dom";

// Mock data simulating backend response
const mockApps = [
  { id: 1, name: "HR Portal (Keka)", url: "#" },
  { id: 2, name: "HR Portal (Spine)", url: "https://vdart.spinenxhr.in/" },
  { id: 3, name: "IT Portal (VSupport)", url: "https://vsupport.vdartinc.com" },
  { id: 4, name: "LMS Portal", url: "https://vdartlearning.com" },
  { id: 5, name: "PM Portal", url: "#" },
];


function QuickAppsCard({ apps = mockApps }) {
  return (
    <div className="p-6 rounded-xl border border-base-300 bg-base-100">
      <div className="flex items-center mb-3 gap-2">
        <span className="bg-primary/10 text-primary rounded-lg p-2">
          <FiGrid size={28} className="w-7 h-7" />
        </span>
        <h2 className="text-xl font-bold">Quick Apps</h2>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {apps.map((app) => {
          const isInternal = app.url.startsWith("/");
          const baseClass = "btn btn-sm btn-block btn-outline font-semibold normal-case";
          return isInternal ? (
            <Link to={app.url} className={baseClass + " bg-base-200 hover:bg-primary/10 text-primary"} key={app.id}>
              {app.name}
            </Link>
          ) : (
            <a href={app.url} className={baseClass + " bg-base-200 hover:bg-primary/10 text-primary"} key={app.id} target="_blank" rel="noopener noreferrer">
              {app.name}
            </a>
          );
        })}
      </div>
    </div>
  );
}

export default QuickAppsCard;