import ReactPaginate from "react-paginate";
import { Icon } from "@shared/ui";
import "./PagePaginate.scss";

interface PagePaginateComponentProps {
  countPage: number;
  onClick: (page: number) => void;
  currentPage: number;
}

const PagePaginate = ({ countPage, onClick, currentPage = 1 }: PagePaginateComponentProps) => {
  const handlePageClick = (data: { selected: number }) => {
    onClick(data.selected + 1);
  };

  return (
    <ReactPaginate
      breakLabel="..."
      nextLabel={<Icon name="arrow-right" size={20} />}
      previousLabel={<Icon name="arrow-left" size={20} />}
      marginPagesDisplayed={2}
      pageCount={countPage}
      forcePage={currentPage - 1} // Устанавливаем активную страницу (уменьшаем на 1, так как индексация начинается с 0)
      containerClassName="pagination-container"
      pageClassName="pagination-page"
      pageLinkClassName="pagination-page-link"
      activeClassName="pagination-page-active"
      previousClassName="pagination-arrow-container"
      nextClassName="pagination-arrow-container"
      breakClassName="pagination-break"
      renderOnZeroPageCount={null}
      onPageChange={handlePageClick}
    />
  );
};

export default PagePaginate;
