import styles from "./ButtonMore.module.scss";
import Icon from "../icon/Icon";

interface ButtonMoreProps {
  className?: string;
  handleClick?: () => void;
}

const ButtonMore = ({ className, handleClick }: ButtonMoreProps) => {
  return (
    <button onClick={handleClick} className={`${styles.button} ${className}`}>
      <Icon className={styles.button_icon} size={20} name="arrow-up-right" />
    </button>
  );
};

export default ButtonMore;
