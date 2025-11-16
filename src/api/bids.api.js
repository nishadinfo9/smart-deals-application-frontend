export const createBids = async (data) => {
  return await fetch(`http://localhost:8080/bids/create`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data),
  });
};

export const updateBids = async (data, id) => {
  return await fetch(`http://localhost:8080/bids/update/${id}`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data),
  });
};

export const bidsById = async (id) => {
  const res = await fetch(
    `http://localhost:8080/api/v1/user/single-bids/${id}`
  );
  return res.json();
};
