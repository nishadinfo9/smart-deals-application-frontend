import React from "react";
import { Link, useLoaderData } from "react-router-dom";
import Button from "../utils/Button";

const BidDetails = () => {
  const { data } = useLoaderData();
  console.log(data);

  return (
    <div>
      {/* product info */}
      <div>
        <div></div>
        <div>
          <button className="btn btn-primary">
            I want to Buy this Product
          </button>

          <Link to={`/edit/${data._id}`} className="btn btn-error">
            Edit
          </Link>
          <dialog
            //ref={bidModalRef}
            className="modal modal-bottom sm:modal-middle"
          >
            <div className="modal-box">
              <h3 className="font-bold text-lg">Give the best offer!</h3>
              <p className="py-4">Offer something seller can not resist</p>
            </div>
          </dialog>
        </div>
      </div>
      {/* bids for this product */}
      <div>
        <h3 className="text-3xl">
          Bids for this Product:{" "}
          <span className="text-primary">{data.length}</span>
        </h3>
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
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
              {/* row 1 */}
              {/* {data.map((bid, index) => ( */}
              <tr>
                {/* <th>{index + 1} </th> */}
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
                      <div className="font-bold">{data.title}</div>
                      <div className="text-sm opacity-50">United States</div>
                    </div>
                  </div>
                </td>
                <td>buyer email</td>
                <td>bid_price</td>
                <th>
                  <button className="btn btn-ghost btn-xs">details</button>
                </th>
              </tr>
              {/* ))} */}
              {/* row 2 */}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BidDetails;
