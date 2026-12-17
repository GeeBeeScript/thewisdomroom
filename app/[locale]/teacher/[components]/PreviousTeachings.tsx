import { getTeacherTeachings } from "@/actions/teaching-actions";
import { useState, useEffect } from "react";
import DisplayTeachings, { TeachingRecord } from "./DisplayTeachings";
import { formatDate } from "./TeacherUi";

const StatTile = ({ label, value }: { label: string; value: string | number }) => (
  <div className="bg-gray-200/40 rounded-lg px-3 py-3 sm:px-5 sm:py-4 flex flex-col gap-1 min-w-0">
    <span className="font-chivo text-[0.65rem] sm:text-xs font-bold uppercase tracking-wider text-[#777] truncate">
      {label}
    </span>
    <span className="font-hanken font-bold text-base sm:text-2xl text-[#222] truncate">{value}</span>
  </div>
);

const PreviousTeachings = () => {
  const [allTeachings, setAllTeachings] = useState<TeachingRecord[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const getTeachings = async () => {
      setIsLoading(true);
      const teachings = await getTeacherTeachings();
      setAllTeachings(teachings);
      setIsLoading(false);
    };
    getTeachings();
  }, []);

  const removeTeaching = (id: string) => {
    setAllTeachings((prev) => prev.filter((item) => item.id !== id));
  };

  const highPriority = allTeachings.filter(
    (item) => item.priorityRank !== null && item.priorityRank <= 2,
  ).length;

  const lastUpdated = allTeachings.reduce<Date | null>(
    (latest, item) =>
      !latest || new Date(item.updatedAt) > latest ? new Date(item.updatedAt) : latest,
    null,
  );

  return (
    <div className="w-full flex flex-col gap-6">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <StatTile label="Teachings" value={isLoading ? "–" : allTeachings.length} />
        <StatTile label="High priority" value={isLoading ? "–" : highPriority} />
        <StatTile
          label="Last updated"
          value={isLoading || !lastUpdated ? "–" : formatDate(lastUpdated)}
        />
      </div>
      <DisplayTeachings
        allTeachings={allTeachings}
        isLoading={isLoading}
        onDeleted={removeTeaching}
      />
    </div>
  );
};

export default PreviousTeachings;
