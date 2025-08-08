import { Link } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

// Mock data simulating API response
const mockShoutouts = [
  {
    id: 1,
    name: "Jane Doe",
    message: 'received a "Team Player" award for her exceptional work on the Q2 project. Amazing job, Jane!'
  },
  {
    id: 2,
    name: "Michael Smith",
    message: 'gave a big shoutout to the <span class="font-semibold">IT team</span> for the seamless server migration over the weekend.'
  },
];

function ShoutoutsCard({ shoutouts = mockShoutouts }) {
  // Helper to deterministically select a color based on name
  function getColorFromName(name) {
    const colors = [
      "34D399", // green
      "FBBF24", // yellow
      "A78BFA", // purple
      "F87171", // red
      "60A5FA", // blue
      "F472B6", // pink
      "FCD34D", // gold
      "4ADE80", // teal
      "FCA5A5", // light red
      "818CF8", // indigo
    ];
    // Sum ASCII values of all characters in the name
    const asciiSum = name.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
    // Get a number between 0 and 9
    const idx = asciiSum % colors.length;
    return colors[idx];
  }

  // Helper to get initials from name
  function getInitials(name) {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  }


  const handleViewAllClick = (e) => {
    e.preventDefault();
    toast.info("Under Development", { autoClose: 2000, position: "top-right" });
  };

  return (
    <div className="p-6 rounded-lg border border-base-300 relative">
      <ToastContainer />
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Shoutouts & Recognition</h2>
        <Link
          to="#"
          className="btn btn-sm btn-ghost text-gray-600 text-sm font-semibold"
          onClick={handleViewAllClick}
        >
          View all
        </Link>
      </div>
      <div className="space-y-4">
        {shoutouts.map((item) => {
          const color = getColorFromName(item.name);
          const initials = getInitials(item.name);
          const imgUrl = `https://placehold.co/48x48/${color}/FFFFFF?text=${initials}`;
          return (
            <div
              key={item.id}
              className="border border-base-300 p-4 rounded-lg flex items-center space-x-4"
              // style={{ borderColor: `#${color}` }}
            >
              <img src={imgUrl} className="w-12 h-12 rounded-full" alt={item.name} />
              <p className="">
                <span className="font-semibold">{item.name}</span>{" "}
                <span dangerouslySetInnerHTML={{ __html: item.message }} />
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ShoutoutsCard;