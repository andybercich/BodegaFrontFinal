import styles from "./Header.module.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { BiUser } from "react-icons/bi";
import { FiShoppingCart } from "react-icons/fi";
import { useUserStore } from "../../../../store/storeUser";
import { useCarritoStore } from "../../../../store/storeCarrito";
import { IoIosLogOut } from "react-icons/io";
import type { Categoria } from "../../../../types/Categories/Categoria";
import { CategoriaService } from "../../../../services/CategoriaService/CategoriaService";
import { useFiltroStore } from "../../../../store/useFiltroStore";
import { IoMenuSharp } from "react-icons/io5";

export const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/home";
  const [scrolled, setScrolled] = useState(false);
  const { cantidadTotal } = useCarritoStore();
  const { user, clearUser } = useUserStore();
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const setCategoriaFilter = useFiltroStore((state) => state.setCategorias);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (location.pathname === "/home") {
      const handleScroll = () => {
        setScrolled(window.scrollY > 50);
      };
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    } else {
      setScrolled(true);
    }
  }, [location.pathname]);

  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const data = await CategoriaService.getAll();
        setCategorias(data);
      } catch (error) {
        console.log("Error al traer categorias: " + error);
      }
    };
    fetchCategorias();
  }, []);

  const handleClickCategory = (categoria: Categoria) => {
    setCategoriaFilter([categoria.id!]);
    navigate("/products");
  };

  const handleNavigate = () => {
    if (user) {
      navigate("/user");
    } else {
      navigate("/login");
    }
  };

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${
        isHome ? styles.home : ""
      }`}
    >
      <div className={styles.contentHeader}>
        <div className={styles.containerLogo} onClick={() => navigate("/home")}>
          <img
            className={styles.logo}
            src="/logo/LogoHeader.png"
            alt="Bodega Tierra Noble"
          />
        </div>

        <div className={styles.centerGroup}>
          <nav className={styles.nav}>
            <ul className={styles.list}>
              <li className={styles.mainItem}>
                <span onClick={() => navigate("/products")}>Productos</span>
                <ul className={styles.subItem}>
                  {categorias.map((cat) => (
                    <li key={cat.id} onClick={() => handleClickCategory(cat)}>
                      {cat.nombre}
                    </li>
                  ))}
                </ul>
              </li>
              <li className={styles.mainItem}>
                <span>Nosotros</span>
                <ul className={styles.subItem}>
                  <li onClick={() => navigate("/blogs")}>Blog</li>
                  <li onClick={() => navigate("/contact")}>Contacto</li>
                  <li onClick={() => navigate("/information")}>Información</li>
                </ul>
              </li>
              <li
                className={styles.mainItem}
                onClick={() => navigate("/favorites")}
              >
                <span>Favoritos</span>
              </li>
              {user && user.rol === "ADMIN" && (
                <li
                  className={styles.mainItem}
                  onClick={() => navigate("/admin")}
                >
                  <span>Admin</span>
                </li>
              )}
            </ul>
          </nav>

          <div className={styles.icons}>
            {user ? (
              <p className={styles.welcomeText}>
                ¡Hola de nuevo, {user.nombre}!
              </p>
            ) : (
              <p className={styles.welcomeText}>¡Inicia Sesión!</p>
            )}
            <span title="Perfil" onClick={handleNavigate}>
              <BiUser size={32} />
            </span>
            <span title="Ver carrito" onClick={() => navigate("/cart")}>
              <FiShoppingCart size={28} />
              {cantidadTotal > 0 && <span>{cantidadTotal}</span>}
            </span>
            {user && (
              <span
                title="Cerrar sesión"
                onClick={() => {
                  clearUser();
                  navigate("/home");
                }}
              >
                <IoIosLogOut size={28} />
              </span>
            )}
          </div>
        </div>

        <div className={styles.mobileMenu}>
          <span
            title="Ver carrito"
            onClick={() => navigate("/cart")}
            className={styles.cartIcon}
          >
            <FiShoppingCart size={28} />
            {cantidadTotal > 0 && <span>{cantidadTotal}</span>}
          </span>

          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <IoMenuSharp size={28} />
          </button>
        </div>
      </div>

      <div
        className={`${styles.mobileNav} ${
          menuOpen ? styles.mobileNavOpen : ""
        }`}
      >
        <div className={styles.mobileNavContent}>
          <div className={styles.userInfo}>
            {user ? <p>¡Hola, {user.nombre}!</p> : <p>Bienvenido</p>}
          </div>

          <nav className={styles.mobileNavMenu}>
            <ul>
              <li onClick={() => navigate("/products")}>Productos</li>
              <li onClick={() => navigate("/favorites")}>Favoritos</li>
              <li onClick={() => navigate("/blogs")}>Blog</li>
              <li onClick={() => navigate("/contact")}>Contacto</li>
              <li onClick={() => navigate("/information")}>Información</li>
              <li onClick={handleNavigate}>
                {user ? "Perfil" : "Iniciar Sesión"}
              </li>
              {user && (
                <li
                  onClick={() => {
                    clearUser();
                    navigate("/home");
                  }}
                >
                  Cerrar Sesión
                </li>
              )}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};
