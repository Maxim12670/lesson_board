export interface FilterOption {
  value: string;
  label: string;
}

export interface IFilter {
  title: string;
  value: string;
  options: FilterOption[];
}
