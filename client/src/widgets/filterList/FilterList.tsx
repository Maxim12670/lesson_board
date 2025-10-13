import { ClearButton, Select } from "@shared/ui";
import styles from "./FilterList.module.scss";
import type { IFilter } from "@entities/filter/IFilter";
import { memo } from "react";

interface FiltersListProps {
  filters: IFilter[];
  onSelectFilter: (filterType: string, optionValue: string) => void;
  onClearFilters: () => void;
  selectedFilters: Record<string, string[]>;
}

const FiltersList = memo(({ filters = [], onSelectFilter, onClearFilters, selectedFilters }: FiltersListProps) => {
  return (
    <>
      {filters.map((filter) => (
        <Select
          key={filter.value}
          className={styles.filter}
          filter={filter}
          onSelectOption={(optionValue) => onSelectFilter(filter.value, optionValue)}
          selectedValues={selectedFilters[filter.value] || []}
        />
      ))}
      <ClearButton className={styles.filter_clear_btn} handleClick={onClearFilters} />
    </>
  );
});

export default FiltersList;
