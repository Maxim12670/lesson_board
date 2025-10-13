import styles from "./Select.module.scss";
import Icon from "../icon/Icon";
import { useState } from "react";
import type { IFilter } from "@entities/filter/IFilter";

interface SelectOptionProps {
  label: string;
  value: string;
  isSelected: boolean;
  disabled?: boolean;
  onSelect: (value: string) => void;
}

interface SelectProps {
  className?: string;
  filter: IFilter;
  onSelectOption: (value: string) => void;
  selectedValues?: string[];
}

const SelectOption = ({ label, value, isSelected, disabled = false, onSelect }: SelectOptionProps) => {
  const handleChangeSelect = () => {
    onSelect(value);
  };

  return (
    <nav className={styles.list_item}>
      <button className={styles.list_button} onClick={handleChangeSelect} disabled={disabled}>
        <div className={`${styles.checkbox} ${isSelected && styles.checkbox_select}`}>
          <Icon name="check" className={styles.checkbox_icon} />
        </div>
        <h3>{label}</h3>
      </button>
    </nav>
  );
};

const Select = ({ className, filter, onSelectOption, selectedValues = [] }: SelectProps) => {
  const [isOpen, setOpen] = useState<boolean>(false);

  const toggleOpen = () => {
    setOpen(!isOpen);
  };

  return (
    <div className={`${styles.select} ${className}`}>
      <button className={styles.button} onClick={toggleOpen}>
        <h3>{filter.title}</h3>
        <Icon name={isOpen ? "chevron-up" : "chevron-down"} className={styles.icon} />
      </button>
      <div className={`${styles.list} ${!isOpen && styles.list_hidden}`}>
        {filter.options.map((item, i) => (
          <SelectOption
            key={`filter${i}`}
            label={item.label}
            value={item.value}
            isSelected={selectedValues.includes(item.value)}
            onSelect={onSelectOption}
          />
        ))}
      </div>
    </div>
  );
};

export default Select;
