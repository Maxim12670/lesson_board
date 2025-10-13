import { memo, useEffect } from "react";
import { ButtonMore, Loader } from "@shared/ui";
import styles from "./ProgramList.module.scss";
import type { ProgramRequest } from "@entities/program/IProgram";
import PagePaginate from "@widgets/pagePaginate/PagePaginate";
import { useGetProgramMutation } from "@app/store/slice/program.slice";

interface ProgramListProps {
  requestData: ProgramRequest;
  currentPage: number;
  onChangePage: (page: number) => void;
}

const ProgramList = memo(({ requestData, currentPage, onChangePage }: ProgramListProps) => {
  const [getPrograms, { data: programs, isLoading }] = useGetProgramMutation();

  useEffect(() => {
    getPrograms(requestData);
  }, [getPrograms, requestData]);

  if (isLoading) {
    return <Loader isLoading={isLoading} />;
  }

  if (!programs?.data || programs.data.length === 0) {
    return <h2 style={{ marginTop: 50, textAlign: "center" }}>По выбранным параметрам нет образовательных программ</h2>;
  }

  return (
    <>
      {programs.data.map((program) => (
        <section className={styles.program} key={program.id}>
          <h3 className={styles.program_code}>{program.code}</h3>
          <h2 className={styles.program_title}>{program.title}</h2>
          <div className={styles.program_wrapper}>
            {program.fields.map((field) => (
              <div className={styles.program_content} key={field.title}>
                <h4 className={styles.program_subtitle}>{field.title}</h4>
                <h5>{field.value}</h5>
              </div>
            ))}
          </div>
          <div className={styles.program_container}>
            <div className={styles.program_forms}>
              <h4 className={styles.program_forms_item}>{program.form}</h4>
              {program.level !== "" && <h4 className={styles.program_forms_item}>{program.level}</h4>}
              {program.city !== "" && <h4 className={styles.program_forms_item}>{program.city}</h4>}
            </div>
            <ButtonMore className={styles.program_button} />
          </div>
        </section>
      ))}
      <PagePaginate countPage={programs.totalPages} onClick={onChangePage} currentPage={currentPage} />
    </>
  );
});

export default ProgramList;
