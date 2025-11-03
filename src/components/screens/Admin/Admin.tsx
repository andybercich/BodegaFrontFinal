import { useState } from "react";
import { HeaderAdmin } from "../../ui/Headers/HeaderAdmin/HeaderAdmin";
import { SlidebarAdmin } from "../../ui/Slidebar/SlidebarAdmin/SlidebarAdmin";
import styles from "./Admin.module.css";
import { ArticlesAdmin } from "./ArticlesAdmin/ArticlesAdmin";
import { CategoriesAdmin } from "./CategoriesAdmin/CategoriesAdmin";
import { UsersAdmin } from "./UsersAdmin/UsersAdmin";
import { ProductsAdmin } from "./ProductsAdmin/ProductsAdmin";
import { DiscountsAdmin } from "./DiscountsAdmin/DiscountsAdmin";
import { OrdersAdmin } from "./OrdersAdmin/OrdersAdmin";
import { DiscountCodeAdmin } from "./DiscountCodeAdmin/DiscountCodeAdmin";

export const Admin = () => {
  const [activeTab, setActiveTab] = useState("productos");

  return (
    <>
      <HeaderAdmin />
      <div className={styles.container}>
        <div className={styles.containerOptions}>
          <SlidebarAdmin activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        <div className={styles.containerTable}>
          {activeTab === "productos" && <ProductsAdmin />}
          {activeTab === "articulos" && <ArticlesAdmin />}
          {activeTab === "categorias" && <CategoriesAdmin />}
          {activeTab === "usuarios" && <UsersAdmin />}
          {activeTab === "descuentos" && <DiscountsAdmin />}
          {activeTab === "pedidos" && <OrdersAdmin />}
          {activeTab === "codigos" && <DiscountCodeAdmin />}
        </div>
      </div>
    </>
  );
};
