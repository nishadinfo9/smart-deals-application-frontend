import React, { useContext, useEffect, useState } from "react";
import Button from "../utils/Button";
import Input from "../utils/Input";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContenxt";
import { updateBids, createBids } from "../api/bids.api";

const AddBids = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: { username: user.displayName, email: user.email, bids: "" },
  });

  const BidsHandler = async (data) => {
    if (!isEdit) {
      if (!data) return;
      const newBids = {
        product: user.uid,
        buyer_name: data.username,
        buyer_email: data.email,
        buyer_image: user.photoURL,
        bid_price: data.bids,
        status: "pending",
        createdAt: new Date(),
      };

      await createBids(newBids);
    } else {
      const newBids = {
        bid_price: data.bids,
        status: "completed",
      };
      await updateBids(newBids, id);
    }
    reset();
    navigate("/mybids");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#0f172a] text-gray-200">
      <div className="w-full max-w-md bg-[#1e293b] rounded-2xl shadow-lg p-8 border border-[#334155]">
        <h2 className="text-2xl font-semibold text-center mb-6 text-gray-100">
          {id ? "Update Bids" : "Add New Bids"}
        </h2>

        <form onSubmit={handleSubmit(BidsHandler)} className="space-y-5">
          <Input
            placeholder="Your Name"
            type="text"
            label={"Username"}
            {...register("username", { required: "name is required" })}
            error={errors?.name?.message}
          />
          <Input
            placeholder="Enter Bids Email"
            type="text"
            label={"Email"}
            {...register("email", { required: "email is required" })}
            error={errors?.email?.message}
          />
          <Input
            type={"Number"}
            label={"Bids"}
            placeholder="Describe your Bids..."
            {...register("bids", {
              required: "bids is required",
            })}
            error={errors?.bids?.message}
          />

          {/* eidt */}

          {isEdit && <></>}

          <Button type="submit" className="btn-success">
            {id ? "Update Bids" : "Add Bids"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default AddBids;
