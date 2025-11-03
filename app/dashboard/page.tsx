"use client";

import OrderList from "@/components/OrderList";
import { useAuth } from "@/contexts/AuthContext";

function DashboardPage() {
  const { dataUser } = useAuth();
  return (
    <div>
      <section>
        <p>{dataUser?.user.name}</p>
        <p>{dataUser?.user.email}</p>
        <p>{dataUser?.user.address}</p>
        <p>{dataUser?.user.phone}</p>
      </section>
      <section>
        <OrderList />
      </section>
    </div>
  );
}

export default DashboardPage;
