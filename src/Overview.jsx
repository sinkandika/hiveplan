import { useState, useEffect } from "react";
import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";

function Overview() {
  const [counts, setCounts] = useState({
    active: 0,
    complete: 0,
    overdue: 0,
    total: 0,
  });

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "projects"));
        let active = 0;
        let complete = 0;
        let overdue = 0;

        querySnapshot.forEach((docSnap) => {
          const data = docSnap.data();
          const status = data.status || "Active";

          if (status === "Active") active++;
          else if (status === "Complete") complete++;
          else if (status === "Overdue") overdue++;
        });

        const total = querySnapshot.size;

        setCounts({ active, complete, overdue, total });
      } catch (err) {
        console.error("Error fetching projects for overview:", err);
      }
    };

    fetchProjects();
  }, []);

  return (
    <div className="px-8 py-5">
      <h1 className="font-gilroy text-2xl font-bold tracking-wider text-[#353330]">
        Overview
      </h1>

      <div className="grid xl:grid-cols-2 2xl:grid-cols-4 mt-5">
        <div className="py-5">
          <span className="font-gilroy font-bold text-lg tracking-wide text-[#353330]">
            Active Task
          </span>
          <div className="mt-2">
            <span className="font-aileron font-bold text-3xl text-[#6B7184]">
              {counts.active}
            </span>
          </div>
        </div>

        <div className="py-5">
          <span className="font-gilroy font-bold text-lg tracking-wide text-[#353330]">
            Complete Task
          </span>
          <div className="mt-2">
            <span className="font-aileron font-bold text-3xl text-[#EDA20A]">
              {counts.complete}
            </span>
          </div>
        </div>

        <div className="py-5">
          <span className="font-gilroy font-bold text-lg tracking-wide text-[#353330]">
            Overdue Task
          </span>
          <div className="mt-2">
            <span className="font-aileron font-bold text-3xl text-[#D83030]">
              {counts.overdue}
            </span>
          </div>
        </div>

        <div className="py-5">
          <span className="font-gilroy font-bold text-lg tracking-wide text-[#353330]">
            Total Task
          </span>
          <div className="mt-2">
            <span className="font-aileron font-bold text-3xl text-[#6B7184]">
              {counts.total}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Overview;
