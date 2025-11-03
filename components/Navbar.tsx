"use client";
import { useAuth } from "@/contexts/AuthContext";
import { NavItems } from "@/helpers/NavItems";
import Link from "next/link";

function Navbar() {
  const { dataUser, logout } = useAuth();
  return (
    <div className="bg-yellow-400 flex w-screen justify-around items-center h-10">
      <section>LOGO COMERCIO</section>
      <section>
        <nav className="flex gap-4">
          {NavItems.map((navigationItem) => {
            return (
              <Link key={navigationItem.id} href={navigationItem.route}>
                {navigationItem.nameToRender}
              </Link>
            );
          })}
          {dataUser ? (
            <p>{dataUser.user.name}</p>
          ) : (
            <Link href={"/auth/login"}>Iniciar sesión</Link>
          )}
          {dataUser && <button onClick={logout}>LOGOUT</button>}
        </nav>
      </section>
    </div>
  );
}

export default Navbar;
