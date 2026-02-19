import { Layout } from '../components/layout/Layout';
import { useAppSelector } from '../redux/hooks';
import { Filters } from '../components/product/Filters';
import { Sorting } from '../components/product/Sorting';
import { ProductGrid } from '../components/product/ProductGrid';
import { Pagination } from '../components/ui/Pagination';
export const Home = () => {
  const totalPages = useAppSelector((state) => state.product.totalPages);

  return (
    <div>
      <Layout>
        <Filters />

        <main className="content">
          <div className="content-header">
            <div className="category-title">
              <h2>Еда</h2>
            </div>

            <Sorting />
          </div>

          <ProductGrid />
          <Pagination totalPages={totalPages} />
        </main>
      </Layout>
    </div>
  );
};
