import React from "react";
import { useLoaderData } from "react-router-dom";
import RecentBids from "../components/RecentBids/RecentBids";

const AllBids = () => {
  const bids = useLoaderData();
  console.log("all bids", bids);

  return (
    <div>
      <h2 className="text-5xl text-center">
        Recent <span className="text-primary">bids</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
        {bids.map((bids) => (
          <RecentBids key={bids._id} bid={bids} />
        ))}
      </div>
    </div>
  );
};

export default AllBids;
