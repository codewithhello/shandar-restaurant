import React from 'react'
import { Link } from 'react-router'
import { useGetCategoriesQuery } from '../services/mealApi'

const Categories = () => {
  const { data: categories = [], isLoading, error } = useGetCategoriesQuery()

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-zinc-900">Food Categories</h1>
        <p className="text-sm text-zinc-500 mt-1">Select a category to view recipes.</p>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-sm text-zinc-500">Loading categories...</div>
      ) : error ? (
        <div className="text-center py-12 text-sm text-red-600 font-semibold">Error loading categories.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.idCategory}
              to={`/?category=${encodeURIComponent(cat.strCategory)}`}
              className="group border border-zinc-200 rounded-lg bg-white p-4 hover:border-amber-500 hover:shadow-sm transition-all flex flex-col justify-between"
            >
              <div>
                <img
                  src={cat.strCategoryThumb}
                  alt={cat.strCategory}
                  className="w-32 h-24 object-contain mx-auto"
                />
                <h3 className="font-bold text-lg text-zinc-900 text-center mt-2 group-hover:text-amber-600 transition-colors">{cat.strCategory}</h3>
                <p className="text-xs text-zinc-500 mt-2 line-clamp-3 leading-relaxed">
                  {cat.strCategoryDescription}
                </p>
              </div>
              <div className="text-center mt-4 pt-2 border-t border-zinc-100 text-xs font-bold text-amber-600">
                View Recipes →
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default Categories
