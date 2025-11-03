"use client";

import { useFormik } from "formik";
import {
  RegisterFormValuesInterface,
  registerInitialValues,
  registerValidationSchema,
} from "./RegisterValidator";
import { registerUser } from "@/services/users.services";
import { useRouter } from "next/navigation";

function RegisterForm() {
  const router = useRouter();

  const formik = useFormik<RegisterFormValuesInterface>({
    initialValues: registerInitialValues,
    validationSchema: registerValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      // Tomar los values, y enviarlos a nuestro SERVICIO
      // Construir el servicio de registro
      const response = await registerUser(values);
      console.log("Resultado del registro:", response);
      resetForm();
      router.push("/auth/login");
    },
  });

  return (
    // email, password, name, address, phone
    <div className="bg-blueDark h-[500px] flex items-center justify-center">
      <form
        className="flex flex-col items-center justify-center"
        onSubmit={formik.handleSubmit}
      >
        <div className="flex flex-col">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
          />
          {formik.errors.email && <p>{formik.errors.email}</p>}
        </div>
        <div className="flex flex-col">
          <label htmlFor="password">Contraseña</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
          />
          {formik.errors.password && <p>{formik.errors.password}</p>}
        </div>
        <div className="flex flex-col">
          <label htmlFor="confirmPassword">Validar Contraseña</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
          />
          {formik.errors.confirmPassword && (
            <p>{formik.errors.confirmPassword}</p>
          )}
        </div>
        <div className="flex flex-col">
          <label htmlFor="name">Nombre</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
          />
          {formik.errors.name && <p>{formik.errors.name}</p>}
        </div>
        <div className="flex flex-col">
          <label htmlFor="address">Dirección</label>
          <input
            type="text"
            id="address"
            name="address"
            value={formik.values.address}
            onChange={formik.handleChange}
          />
          {formik.errors.address && <p>{formik.errors.address}</p>}
        </div>
        <div className="flex flex-col">
          <label htmlFor="phone">Telefono</label>
          <input
            type="text"
            id="phone"
            name="phone"
            value={formik.values.phone}
            onChange={formik.handleChange}
          />
          {formik.errors.phone && <p>{formik.errors.phone}</p>}
        </div>
        <button type="submit">Registrate</button>
      </form>
    </div>
  );
}

export default RegisterForm;
