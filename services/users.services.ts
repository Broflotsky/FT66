/* eslint-disable @typescript-eslint/no-explicit-any */
import { LoginFormValuesInterface } from "@/components/LoginForm/LoginValidator";
import { RegisterFormValuesInterface } from "@/components/RegisterForm/RegisterValidator";

const APIURL = process.env.NEXT_PUBLIC_API_URL;

export const registerUser = async (userData: RegisterFormValuesInterface) => {
  try {
    const response = await fetch(`${APIURL}/users/register`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    if (response.ok) {
      return response.json();
    } else {
      alert("No pudimos registrarte con éxito");
      throw new Error("Registro fallido");
    }
  } catch (error: any) {
    throw new Error(error);
  }
};

export const loginUser = async (userData: LoginFormValuesInterface) => {
  try {
    const response = await fetch(`${APIURL}/users/login`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(userData),
    });
    if (response.ok) {
      return response.json();
    } else {
      alert("No pudimos loguearte con éxito");
      throw new Error("Logueo fallido");
    }
  } catch (error: any) {
    throw new Error(error);
  }
};
