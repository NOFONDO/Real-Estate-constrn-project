import { useState } from 'react';
import { Search } from 'lucide-react';
import SEO from '../components/SEO';
import PropertyCard from '../components/PropertyCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import useFetch from '../hooks/useFetch';

const propertyTypes = ['House', 'Apartment', 'Villa', 'Land', 'Commercial', 'Office', 'Shop', 'Other'];

export default function Properties() {
  const [filters, setFilters] = useState({
    search: '', propertyType: '', transactionType: '', status: '',
    minPrice: '', maxPrice: '', sort: '-createdAt', page: 1,
  });

  const params = {
    ...(filters.search && { search: filters.search }),
    ...(filters.propertyType && { propertyType: filters.propertyType }),
    ...(filters.transactionType && { transactionType: filters.transactionType }),
    ...(filters.status && { status: filters.status }),
    ...(filters.minPrice && { 'price[gte]': filters.minPrice }),
    ...(filters.maxPrice && { 'price[lte]': filters.maxPrice }),
    sort: filters.sort,
    page: filters.page,
    limit: 9,
  };

  const { data, loading, error } = useFetch('/properties', { params });

  const update = (key, value) => setFilters((f) => ({ ...f, [key]: value, page: 1 }));

  return (
    <>
      <SEO title="Properties" description="Browse available properties for sale and rent from SCHALOM Construction & Real Estate Company." />

      <section className="bg-forest-950 text-white section pt-32 pb-16">
        <div className="container-max text-center">
          <p className="eyebrow text-forest-300 mb-4">Real Estate</p>
          <h1 className="font-display text-4xl md:text-5xl max-w-2xl mx-auto leading-tight">Find Your Next Property</h1>
        </div>
      </section>

      <section className="section pt-12">
        <div className="container-max">
          {/* Filters */}
          <div className="card p-6 mb-10 grid md:grid-cols-6 gap-4">
            <div className="md:col-span-2 flex items-center gap-2 border border-stone-200 rounded-sm px-3">
              <Search size={16} className="text-stone-400" />
              <input
                type="text"
                placeholder="Search by title or city..."
                value={filters.search}
                onChange={(e) => update('search', e.target.value)}
                className="w-full py-3 outline-none text-sm"
              />
            </div>
            <select value={filters.propertyType} onChange={(e) => update('propertyType', e.target.value)} className="border border-stone-200 rounded-sm px-3 py-3 text-sm">
              <option value="">All Types</option>
              {propertyTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <select value={filters.transactionType} onChange={(e) => update('transactionType', e.target.value)} className="border border-stone-200 rounded-sm px-3 py-3 text-sm">
              <option value="">Sale or Rent</option>
              <option value="Sale">Sale</option>
              <option value="Rent">Rent</option>
            </select>
            <select value={filters.status} onChange={(e) => update('status', e.target.value)} className="border border-stone-200 rounded-sm px-3 py-3 text-sm">
              <option value="">Any Status</option>
              <option value="Available">Available</option>
              <option value="Reserved">Reserved</option>
              <option value="Sold">Sold</option>
              <option value="Rented">Rented</option>
            </select>
            <select value={filters.sort} onChange={(e) => update('sort', e.target.value)} className="border border-stone-200 rounded-sm px-3 py-3 text-sm">
              <option value="-createdAt">Newest First</option>
              <option value="price">Price: Low to High</option>
              <option value="-price">Price: High to Low</option>
            </select>
          </div>

          {loading && <Loader label="Loading properties..." />}
          {error && <ErrorMessage message="Unable to load properties. Please try again." />}

          {!loading && !error && (
            <>
              {(data?.data || []).length === 0 ? (
                <EmptyState title="No properties match your search" description="Try adjusting your filters." />
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data.data.map((p) => <PropertyCard key={p._id} property={p} />)}
                </div>
              )}

              {data?.pages > 1 && (
                <div className="flex justify-center gap-2 mt-12">
                  {Array.from({ length: data.pages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setFilters((f) => ({ ...f, page: i + 1 }))}
                      className={`w-10 h-10 rounded-sm text-sm font-medium ${
                        filters.page === i + 1 ? 'bg-forest-800 text-white' : 'border border-stone-200 text-stone-600'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
