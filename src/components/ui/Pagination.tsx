import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RootState } from '../../redux/store';
import { setCurrentPage } from '../../redux/Filter/filterSlice';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';

interface PaginationProps {
  totalPages: number;
}

export const Pagination = ({ totalPages }: PaginationProps) => {
  const dispatch = useAppDispatch();
  const currentPage = useAppSelector(
    (state: RootState) => state.filters.currentPage,
  );

  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const pageParam = searchParams.get('page');
    if (pageParam) {
      dispatch(setCurrentPage(Number(pageParam)));
    }
  }, [searchParams, dispatch]);

  useEffect(() => {
    const params = Object.fromEntries(searchParams.entries());
    params.page = String(currentPage);
    setSearchParams(params);
  }, [searchParams, currentPage, setSearchParams]);

  return (
    <div className="pagination">
      <button
        className="page-btn"
        disabled={currentPage === 1}
        onClick={() => dispatch(setCurrentPage(currentPage - 1))}>
        «
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          className={`page-btn ${currentPage === page ? 'active' : ''}`}
          onClick={() => dispatch(setCurrentPage(page))}>
          {page}
        </button>
      ))}

      <button
        className="page-btn"
        disabled={currentPage === totalPages}
        onClick={() => dispatch(setCurrentPage(currentPage + 1))}>
        »
      </button>
    </div>
  );
};
