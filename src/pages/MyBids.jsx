import React, { useEffect } from "react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContenxt";
import { useState } from "react";
import { Link } from "react-router-dom";

const MyBids = () => {
  const { user } = useContext(AuthContext);
  const [bids, setBids] = useState([]);
  console.log("bids", bids);

  useEffect(() => {
    const apiHandler = async () => {
      const res = await fetch(
        `http://localhost:8080/myBids?email=${user?.email}`,
        {
          method: "GET",
          headers: {
            authorization: `Bearer ${user.accessToken}`,
          },
        }
      );
      const data = await res.json();
      setBids(data);
    };
    apiHandler();
  }, [user]);

  const handleDeleteBid = async (id) => {
    console.log(id);
    const res = await fetch(`http://localhost:8080/bids/delete/${id}`, {
      method: "DELETE",
    });
    const data = await res.json();
    setBids((bid) => bid.filter((prev) => prev._id !== id));
  };

  return (
    <div>
      <h3>My Bids: {bids.length}</h3>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Seller</th>
              <th>Bid Price</th>
              <th>Status</th>
              <th>Update</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bids?.map((bid, index) => (
              <tr key={bid._id}>
                <td>{index + 1}</td>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src="https://img.daisyui.com/images/profile/demo/5@94.webp"
                          alt="Avatar Tailwind CSS Component"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">Yancy Tear</div>
                      <div className="text-sm opacity-50">Brazil</div>
                    </div>
                  </div>
                </td>
                <td>
                  Wyman-Ledner
                  <br />
                  <span className="badge badge-ghost badge-sm">
                    Community Outreach Specialist
                  </span>
                </td>
                <td>{bid.bid_price}</td>
                <td>
                  {bid.status === "pending" ? (
                    <div className="badge badge-warning">{bid.status}</div>
                  ) : (
                    <div className="badge badge-success">{bid.status}</div>
                  )}
                </td>
                <th>
                  <Link
                    to={`/update/${bid._id}`}
                    className="btn btn-info btn-xs"
                  >
                    Edit
                  </Link>
                </th>
                <th>
                  <button
                    onClick={() => handleDeleteBid(bid._id)}
                    className="btn btn-outline btn-xs"
                  >
                    Remove Bid
                  </button>
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyBids;
