import { Link } from "react-router-dom";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="pagination dashboard-pagination">
      <ul>
        {/* Botão anterior */}
        <li>
          <Link
            to="#"
            className={`page-link ${currentPage === 1 ? "disabled" : ""}`}
            onClick={() =>
              onPageChange && currentPage > 1 && onPageChange(currentPage - 1)
            }
          >
            <i className="fa-solid fa-chevron-left" />
          </Link>
        </li>

        {/* Lista de páginas */}
        {pages.map((page) => (
          <li key={page}>
            <Link
              to="#"
              className={`page-link ${page === currentPage ? "active" : ""}`}
              onClick={() => onPageChange && onPageChange(page)}
            >
              {page}
            </Link>
          </li>
        ))}

        {/* Botão próximo */}
        <li>
          <Link
            to="#"
            className={`page-link ${
              currentPage === totalPages ? "disabled" : ""
            }`}
            onClick={() =>
              onPageChange &&
              currentPage < totalPages &&
              onPageChange(currentPage + 1)
            }
          >
            <i className="fa-solid fa-chevron-right" />
          </Link>
        </li>
      </ul>
    </div>
  );
}
