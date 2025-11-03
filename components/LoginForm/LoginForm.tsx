"use client";

import { useFormik } from "formik";
import {
  LoginFormValuesInterface,
  loginInitialValues,
  loginValidationSchema,
} from "./LoginValidator";
import { loginUser } from "@/services/users.services";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";

function LoginForm() {
  const { setDataUser } = useAuth();
  const router = useRouter();
  //TODO: 1- Debo definir la interfaz de este formulario
  const formik = useFormik<LoginFormValuesInterface>({
    initialValues: loginInitialValues,
    validationSchema: loginValidationSchema,
    onSubmit: async (values) => {
      const response = await loginUser(values);
      setDataUser(response);
      // AQUI DEBERIAMOS ENVIAR LA DATA AL CONTEXTO PARA PERSISTIR LA SESIÓN
      console.log("Usuario logueado", response);
      router.push("/dashboard");
    },
  });

  return (
    <div className="bg-blueDark h-[500px] flex items-center justify-center">
      <form
        className="flex flex-col items-center justify-center"
        onSubmit={formik.handleSubmit}
      >
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            type="email"
          />
          {formik.errors.email && (
            <p className="text-xs text-red-500">{formik.errors.email}</p>
          )}
        </div>
        <div>
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            type="password"
          />
          {formik.errors.password && (
            <p className="text-xs text-red-500">{formik.errors.password}</p>
          )}
        </div>
        <button
          className="cursor-pointer bg-red-500 rounded-2xl h-8 w-[120px]"
          disabled={formik.isSubmitting}
          type="submit"
        >
          {formik.isSubmitting ? "Iniciando sesión..." : "Iniciar sesión."}
        </button>
      </form>
    </div>
  );
}

export default LoginForm;
