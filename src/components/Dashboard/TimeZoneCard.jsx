import { useState, useEffect } from "react";
import Select from "react-select";
import moment from "moment-timezone";
import { FiClock } from "react-icons/fi";

// Get all timezones from moment-timezone
const allTimeZones = moment.tz.names().map(tz => ({
  label: tz,
  value: tz
}));

function getTimeInZone(tz) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: tz,
  }).format(new Date());
}

function TimeZonesCard() {
  const defaultZones = [
    { label: "America/New_York", value: "America/New_York" },
    { label: "America/Los_Angeles", value: "America/Los_Angeles" },
    { label: "Asia/Kolkata", value: "Asia/Kolkata" },
    { label: "Asia/Dubai", value: "Asia/Dubai" },
  ];
  const [userZones, setUserZones] = useState(() => {
    const stored = localStorage.getItem("userTimeZones");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.every(z => z.value && z.label)) {
          return parsed;
        }
      } catch {}
    }
    return defaultZones;
  });
  const [times, setTimes] = useState(() =>
    userZones.map((zone) => getTimeInZone(zone.value))
  );
  const [selectedTz, setSelectedTz] = useState(null);
  const [showRemove, setShowRemove] = useState(false);

  useEffect(() => {
    localStorage.setItem("userTimeZones", JSON.stringify(userZones));
  }, [userZones]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimes(userZones.map((zone) => getTimeInZone(zone.value)));
    }, 60000);
    setTimes(userZones.map((zone) => getTimeInZone(zone.value)));
    return () => clearInterval(interval);
  }, [userZones]);

  const handleAddZone = (e) => {
    e.preventDefault();
    if (!selectedTz) return;
    if (!userZones.some((z) => z.value === selectedTz.value)) {
      setUserZones([...userZones, selectedTz]);
    }
    setSelectedTz(null);
  };

  const handleRemoveZone = (tz) => {
    setUserZones(userZones.filter((z) => z.value !== tz));
  };

  return (
    <div className="p-6 rounded-xl border border-base-300 bg-base-100">
      <div className="flex items-center mb-2 gap-2">
        <span className="bg-primary/10 text-primary rounded-lg p-2">
          <FiClock size={28} className="w-7 h-7" />
        </span>
        <h2 className="text-xl font-bold">Global Timezones</h2>
      </div>
      <form className="mb-4 flex flex-wrap gap-2 items-center" onSubmit={handleAddZone}>
        <div className="w-full sm:w-auto min-w-[180px] flex-1">
          <select
            className="select select-bordered w-full"
            value={selectedTz?.value || ""}
            onChange={e => {
              const tz = allTimeZones.find(z => z.value === e.target.value);
              setSelectedTz(tz || null);
            }}
          >
            <option value="">Search and add a timezone...</option>
            {allTimeZones
              .filter(z => !userZones.some(uz => uz.value === z.value))
              .map(z => (
                <option key={z.value} value={z.value}>{z.label}</option>
              ))}
          </select>
        </div>
        <button
          type="submit"
          className="btn btn-primary btn-sm"
        >
          Add
        </button>
        <button
          type="button"
          className="btn btn-error btn-sm"
          onClick={() => setShowRemove(!showRemove)}
        >
          {showRemove ? "Done": "Remove"}
        </button>
      </form>
      <ul className="space-y-2 text-sm">
        {userZones.map((zone, idx) => (
          <li className="flex justify-between items-center group bg-base-200 rounded-lg px-3 py-2" key={zone.value}>
            <div className="font-semibold text-base-content">{zone.label}</div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-semibold text-base-content/80">{times[idx]}</span>
              {showRemove && (
                <button
                  type="button"
                  className="btn btn-xs btn-circle btn-error"
                  title={`Remove ${zone.label}`}
                  onClick={() => handleRemoveZone(zone.value)}
                  aria-label={`Remove ${zone.label}`}
                >
                  <span aria-hidden="true">×</span>
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TimeZonesCard;