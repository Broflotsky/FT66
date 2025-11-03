import * as Yup from "yup";

// Definición de la interfaz
export interface LoginFormValuesInterface {
  email: string;
  password: string;
}

// Definir los valores iniciales de mi formulario
export const loginInitialValues: LoginFormValuesInterface = {
  email: "",
  password: "",
};

// Definir el esquema de validación. (YUP)
export const loginValidationSchema = Yup.object({
  email: Yup.string()
    .email("Debe tener estructura de email")
    .required("Este campo es obligatorio."),
  password: Yup.string()
    .min(6, "La contraseña debe tener 6 caracteres como minimo.")
    .required("Este campo es obligatorio"),
});
