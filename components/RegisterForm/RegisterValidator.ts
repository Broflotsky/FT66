import * as Yup from "yup";

// definir la interfaz

export interface RegisterFormValuesInterface {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  address: string;
  phone: string;
}

// Defino los valores iniciales

export const registerInitialValues: RegisterFormValuesInterface = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  address: "",
  phone: "",
};

// Defino es esquema de validación

export const registerValidationSchema = Yup.object({
  name: Yup.string().required("El campo es obligatorio"),
  email: Yup.string()
    .email("Debe ser un email válido")
    .required("El campo es obligatorio"),
  password: Yup.string()
    .min(6, " La contraseña debe tener al menos 6 caracteres.")
    .matches(/^[0-9+\-\s()]+$/, "Debe tener un caracter especial")
    .required("El campo es obligatorio"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Las contraseñas deben coincidir.")
    .required("El campo es obligatorio"),
  phone: Yup.string().required("El campo es obligatorio"),
  address: Yup.string().required("El campo es obligatorio"),
});
