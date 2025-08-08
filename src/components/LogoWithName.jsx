function LogoWithName({ 
  direction = "row", // "row" or "col"
  logoClass = "h-8 w-auto",
  textClass = "text-xl",
  gap = "mr-2"
}) {
  return (
    <span className={`flex flex-${direction} items-center`}>
      <img src="/launchpad1.png" alt="VDart One" className={`${logoClass} ${direction === "row" ? gap : "mb-2"}`} />
          <span className={`font-geohumanist ${textClass}`}>VDart One</span>
          <span className={`font-handwritten mx-2 ${textClass}`}>&lt;Launchpad&gt;</span>
    </span>
  );
}

export default LogoWithName;