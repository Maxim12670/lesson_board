import { useEffect, useState, useCallback, type ChangeEvent, useRef } from "react";
import styles from "./MainPage.module.scss";
import { FiltersList, ProgramList } from "@widgets/index";
import { SearchInput, Loader } from "@shared/ui";
import { useGetFilterQuery } from "@app/store/slice/filter.slice";
import type { ProgramRequest } from "@entities/program/IProgram";

function MainPage() {
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({
    level: [],
    form: [],
    city: [],
  });
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchString, setSearchString] = useState<string>("");
  const timerRef = useRef<NodeJS.Timeout>();
  const searchStringRef = useRef<string>("");

  const { data: filters, isLoading: isLoadingFilters } = useGetFilterQuery();

  const handleChangeSearchString = (event: ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value.trim();
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      if (newValue !== searchStringRef.current) {
        searchStringRef.current = newValue;
        setSearchString(newValue);
      }
    }, 1000);
  };

  const handleSelectFilter = useCallback((filterType: string, optionValue: string) => {
    setSelectedFilters((prev) => {
      const currentValues = prev[filterType] || [];
      const newValues = currentValues.includes(optionValue)
        ? currentValues.filter((v) => v !== optionValue)
        : [...currentValues, optionValue];
      return {
        ...prev,
        [filterType]: newValues,
      };
    });
  }, []);

  const handleClearFilters = () => {
    setSelectedFilters({
      level: [],
      form: [],
      city: [],
    });
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (isLoadingFilters) {
    return <Loader isLoading={isLoadingFilters} />;
  }

  const requestData: ProgramRequest = {
    query: searchString,
    filters: {
      level: selectedFilters.level,
      form: selectedFilters.form,
      city: selectedFilters.city,
    },
    page: currentPage,
  };

  return (
    <div className={styles.page}>
      <header className={styles.page_title}>Программы подготовки</header>
      <div>
        <SearchInput className={styles.input} handleChange={handleChangeSearchString} />
        <div className={styles.page_wrapper}>
          <div className={styles.filters}>
            <FiltersList
              filters={filters || []}
              onSelectFilter={handleSelectFilter}
              onClearFilters={handleClearFilters}
              selectedFilters={selectedFilters}
            />
          </div>
          <main className={styles.page_subjects}>
            <ProgramList requestData={requestData} onChangePage={handlePageChange} currentPage={currentPage} />
          </main>
        </div>
      </div>
    </div>
  );
}

export default MainPage;
