import styles from "./ClearButton.module.scss";
import Icon from "../icon/Icon";

interface ClearButtonProps {
  className?: string;
  handleClick?: () => void;
}

const ClearButton = ({ className, handleClick }: ClearButtonProps) => {
  return (
    <button className={`${styles.button} ${className}`} onClick={handleClick}>
      <h3>Сбросить фильтры</h3>
      <div className={styles.button_icon}>
        <Icon name="close" />
      </div>
    </button>
  );
};

export default ClearButton;
