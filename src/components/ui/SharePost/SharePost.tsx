import type { FC } from "react";
import styles from "./SharePost.module.css";
import { FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import type { Articulo } from "../../../types/Articles/Articulo";

interface IProps {
  articulo: Articulo;
}

export const SharePost: FC<IProps> = ({ articulo }) => {
  const postUrl = encodeURIComponent(
    `${window.location.origin}/blogs/${articulo.titulo
      .toLowerCase()
      .replace(/\s+/g, "-")}`
  );
  const postText = encodeURIComponent(articulo.titulo);

  const handleShare = (platform: string) => {
    let url = "";

    switch (platform) {
      case "facebook":
        url = `https://www.facebook.com/sharer/sharer.php?u=${postUrl}`;
        break;
      case "twitter":
        url = `https://twitter.com/intent/tweet?url=${postUrl}&text=${postText}`;
        break;
      case "whatsapp":
        url = `https://api.whatsapp.com/send?text=${postText}:%20${postUrl}`;
        break;
    }

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={styles.sharePost}>
      <span>Compartir:</span>
      <div className={styles.contentIcons}>
        <FaWhatsapp
          className={styles.icon}
          size={18}
          onClick={() => handleShare("whatsapp")}
        />
        <FaFacebookF
          className={styles.icon}
          size={16}
          onClick={() => handleShare("facebook")}
        />
        <BsTwitterX
          className={styles.icon}
          size={16}
          onClick={() => handleShare("twitter")}
        />
      </div>
    </div>
  );
};
