/* eslint-disable @typescript-eslint/no-explicit-any */
const APIURL = process.env.NEXT_PUBLIC_API_URL;

export const createOrder = async (idProducts: number[], token: string) => {
  try {
    console.log(idProducts, token);
    const response = await fetch(`${APIURL}/orders`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({ products: idProducts }),
    });

    const orders = await response.json();
    return orders;
  } catch (error: any) {
    throw new Error("ACAAA", error);
  }
};

export const getAllOrders = async (token: string) => {
  try {
    const res = await fetch(`${APIURL}/users/orders`, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        cache: "no-cache",
        Authorization: token,
      },
    });
    const orders = await res.json();
    return orders;
  } catch (error: any) {
    throw new Error(error);
  }
};
