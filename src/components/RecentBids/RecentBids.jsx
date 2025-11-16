import React from "react";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContenxt";

const RecentBids = ({ bid }) => {
  console.log(bid);
  const { user } = useContext(AuthContext);

  return (
    <div cl>
      {/* head */}

      <table>
        <thead>
          <tr>
            <th>SL No.</th>
            <th>Buyer Name</th>
            <th>Buyer Email</th>
            <th>Bid Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>{1} </th>
            <td>
              <div className="flex items-center gap-3">
                <div className="avatar">
                  <div className="mask mask-squircle h-12 w-12">
                    <img
                      src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                      alt="Avatar Tailwind CSS Component"
                    />
                  </div>
                </div>
                <div>
                  <div className="font-bold">{bid.buyer_name}</div>
                  <div className="text-sm opacity-50">United States</div>
                </div>
              </div>
            </td>
            <td>{bid.buyer_email}</td>
            <td>{bid.bid_price}</td>
            <th>
              <button className="btn btn-ghost btn-xs">details</button>
            </th>
          </tr>
          {/* row 2 */}
        </tbody>
      </table>
    </div>
  );
};

export default RecentBids;
