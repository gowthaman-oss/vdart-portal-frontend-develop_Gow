
import { Link } from "react-router-dom";

const PageItemCard = ({ 
  icon, 
  title, 
  description, 
  linkText, 
  linkHref 
}) => {
  return (
    <div className="rounded-xl border border-base-300 p-6 flex flex-col gap-2 min-w-[220px]">
      <div className="text-3xl mb-2">{icon}</div>
      <div className="font-bold text-lg mb-1">{title}</div>
      <div className="text-gray-600 text-sm flex-1">{description}</div>
      {linkText && linkHref && (
        linkHref.startsWith("/") ? (
          <Link to={linkHref} className="text-indigo-600 font-semibold mt-2 hover:underline text-sm">{linkText} &rarr;</Link>
        ) : (
          <a href={linkHref} className="text-indigo-600 font-semibold mt-2 hover:underline text-sm" target="_blank" rel="noopener noreferrer">{linkText} &rarr;</a>
        )
      )}
    </div>
  );
};

export default PageItemCard;
