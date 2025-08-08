import { FiCalendar } from "react-icons/fi";
import { Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

// Example mock data (move to a separate file or fetch from API in real use)
const mockEvents = [
  {
    id: 1,
    month: "JUL",
    day: "25",
    color: "red",
    title: "Quarterly All-Hands Meeting",
    time: "10:00 AM - Virtual",
  },
  {
    id: 2,
    month: "AUG",
    day: "02",
    color: "blue",
    title: "Summer BBQ Social",
    time: "4:00 PM - Office Patio",
  },
  {
    id: 3,
    month: "SEP",
    day: "05",
    color: "red",
    title: "Autumn Festival",
    time: "4:00 PM - Office Field",
  },
];

function UpcomingEventsCard({ events = mockEvents }) {
  const handleViewAllClick = (e) => {
    e.preventDefault();
    toast.info("Under Development", { autoClose: 2000, position: "top-right" });
  };

  return (
    <div className="p-6 rounded-xl border border-base-300 bg-base-100">
      <ToastContainer />
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <span className="bg-primary/10 text-primary rounded-lg p-2">
            <FiCalendar size={28} className="w-7 h-7" />
          </span>
          <h2 className="text-xl font-bold">Upcoming Events</h2>
        </div>
        <Link
          to="/events"
          className="btn btn-sm btn-ghost text-gray-600 font-semibold"
          onClick={handleViewAllClick}
        >
          View All
        </Link>
      </div>

      <ul className="space-y-3">
        {events.map((event) => (
          <li
            className="flex items-center gap-4 bg-base-200 rounded-lg p-3"
            key={event.id}
          >
            <div
              className={`flex flex-col items-center justify-center rounded-lg px-2 py-1 font-bold
                ${event.color === "red" ? "bg-red-100 text-red-700" : ""}
                ${event.color === "blue" ? "bg-blue-100 text-blue-700" : ""}
                ${event.color === "green" ? "bg-green-100 text-green-700" : ""}
              `}
              style={{ minWidth: 48 }}
            >
              <span className="text-xs">{event.month}</span>
              <span className="text-lg">{event.day}</span>
            </div>
            <div>
              <p className="font-semibold">{event.title}</p>
              <p className="text-sm text-base-content/60">{event.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UpcomingEventsCard;