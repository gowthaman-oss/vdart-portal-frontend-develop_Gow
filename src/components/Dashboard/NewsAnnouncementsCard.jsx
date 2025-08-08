import { Link } from "react-router-dom";

// Mock data simulating API response
const mockNews = [
  {
    id: 1,
    image: "https://placehold.co/100x100/A78BFA/FFFFFF?text=Event",
    type: "news",
    tag: "Company News",
    title: "Announcing Our New Partnership with TechCorp",
    description: "We're thrilled to join forces with TechCorp to innovate and deliver even better solutions...",
    link: "#",
  },
  {
    id: 2,
    image: "https://placehold.co/100x100/FBBF24/FFFFFF?text=AI",
    type: "upskill",
    tag: "Gen AI Section",
    title: "Tip: Using AI for Better Email Drafts",
    description: "Learn how our new internal AI tool can help you write more effective emails in half the time...",
    link: "#",
  },
];

function NewsAnnouncementsCard({ news = mockNews }) {
  return (
    <div className="p-6 rounded-lg border border-base-300 overflow-hidden">

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">News & Announcements</h2>
        <Link
          to="/companynews"
          className="btn btn-sm btn-ghost text-gray-600 text-sm font-semibold"
        >
          View all
        </Link>
      </div>

      <div className="space-y-4">

        {news.map((item, idx) => {
          let tagColor = "text-gray-500";
          let linkText = "Read more →";
          if (item.type === "news") tagColor = "text-indigo-500";
          if (item.type === "upskill") {
            tagColor = "text-amber-500";
            linkText = "Learn how →";
          }

          return (
            <div
              key={item.id}
              className={idx > 0 ? "border-t border-base-300 pt-4 flex items-start space-x-4" : "flex items-start space-x-4"}
            >
              <img 
                src={item.image} 
                className="w-24 h-24 rounded-lg object-cover" 
                alt={item.title} 
              />

              <div className="min-w-0 w-full">
                <p 
                    className={`text-sm font-semibold ${tagColor}`}
                >
                    {item.tag}
                </p>

                <h3 className="font-bold text-lg">{item.title}</h3>

                <p
                  className="mt-1 text-sm truncate max-w-full overflow-hidden"
                  title={item.description}
                >
                  {item.description}
                </p>

                <a
                  href={item.link}
                  className="text-sm text-indigo-600 hover:underline mt-2 inline-block"
                >
                  {linkText}
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default NewsAnnouncementsCard;