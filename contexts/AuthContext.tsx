"use client";

import { userSessionInterface } from "@/interfaces/usersession.interface";
import { createContext, useContext, useEffect, useState } from "react";

// 1- Una interfaz del contexto , define el 'contrato' del contexto (LISTO)
// 2- Creación del contexto ,  definiendo los valores iniciales por defecto. (LOS VALORES AQUI SERAN 'PLACERHOLDERS') (LISTO)
// 3- vamos a crear el PROVIDER (ESTE ES EL NUCLEO DE MI CONTEXTO , MI COMPONENTE PRINCIPAL) (LISTO)
// 4- Vamos a exponer el contexto por un hook

interface AuthContextProps {
  dataUser: userSessionInterface | null;
  setDataUser: (dataUser: userSessionInterface | null) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextProps>({
  dataUser: null,
  setDataUser: () => {},
  logout: () => {},
});

interface AuthProviderProps {
  children: React.ReactElement;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [dataUser, setDataUser] = useState<userSessionInterface | null>(null);

  // VAMOS A DEFINIR LOS USEEFFECT DE LA LÓGICA DEL CONTEXT, AQUI TENDREMOS 2 CASOS:
  // 1- EL PRIMER USEEFFECT SE ENCARGARA DE ALMACENAR EN LOCALSTORAGE LA DATA QUE ME LLEGUE DEL USUARIO, OSEA QUE ESTE USEEFFECT TENDRA COMO DEPENDENCIA
  // DATAUSER
  useEffect(() => {
    if (dataUser) {
      localStorage.setItem("userSession", JSON.stringify(dataUser));
    }
  }, [dataUser]);

  // 2- EL SEGUNDO USEEFFECT SE VA A EJECUTAR SIEMPRE(SE MONTE EL COMPONENTE), OSEA QUE NO TENDRA DEPENDENCIAS, Y SERA EL ENCARGADO DE LEER LA LOCAL STORAGE
  //   BUSCANDO UNA SESIÓN Y SI ENCUENTRA DATOS SETEA EL ESTADO CON ESA INFORMACIÓN
  useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      const dataFromLocalStorage = localStorage.getItem("userSession");
      if (dataFromLocalStorage) {
        setDataUser(JSON.parse(dataFromLocalStorage));
      }
    }
  }, []);

  const logout = () => {
    setDataUser(null);
    localStorage.removeItem("userSession");
  };

  return (
    <AuthContext.Provider value={{ dataUser, setDataUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
