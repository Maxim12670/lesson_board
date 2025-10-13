import styles from "./SearchInput.module.scss";
import { Icon } from "../index";
import type { ChangeEvent } from "react";

interface SearchInputProps {
  className?: string;
  handleChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

const SearchInput = ({ className, handleChange }: SearchInputProps) => {
  return (
    <div className={`${styles.searchWrapper} ${className}`}>
      <Icon name="search" className={styles.icon} />
      <input type="text" placeholder="Поиск..." className={styles.input} onChange={handleChange} />
    </div>
  );
};

export default SearchInput;
