import React, { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router'
import { toast } from 'react-toastify'
import { useGetCategoriesQuery, useGetMealsByCategoryQuery, useSearchMealsQuery } from '../services/mealApi'

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryParam = searchParams.get('category')

  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || '')

  // Sync state if category param changes in URL
  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam)
      setSearchQuery('')
    }
  }, [categoryParam])

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery)
    }, 300)
    return () => clearTimeout(timer)
  }, [searchQuery])

  // Fetch all categories
  const {
    data: categories = [],
    isLoading: isCatsLoading,
    error: catsError,
  } = useGetCategoriesQuery()

  // Set default category once list is loaded
  useEffect(() => {
    if (categories.length > 0 && !selectedCategory && !categoryParam && !searchQuery) {
      setSelectedCategory(categories[0].strCategory)
    }
  }, [categories, selectedCategory, categoryParam, searchQuery])

  const isSearching = debouncedSearch.trim() !== ''

  // Fetch meals by category
  const {
    data: categoryMeals = [],
    isLoading: isCatMealsLoading,
    isFetching: isCatMealsFetching,
    error: catMealsError,
  } = useGetMealsByCategoryQuery(selectedCategory, {
    skip: isSearching || !selectedCategory,
  })

  // Fetch meals by search keyword
  const {
    data: searchMeals = [],
    isLoading: isSearchLoading,
    isFetching: isSearchFetching,
    error: searchError,
  } = useSearchMealsQuery(debouncedSearch, {
    skip: !isSearching,
  })

  const meals = isSearching ? searchMeals : categoryMeals
  const isMealsLoading = isSearching 
    ? (isSearchLoading || isSearchFetching) 
    : (isCatMealsLoading || isCatMealsFetching || isCatsLoading)
  const isError = catsError || (isSearching ? searchError : catMealsError)

  const handleAddToOrder = (e, mealName) => {
    e.preventDefault()
    e.stopPropagation()
    toast.success(`Added ${mealName} to order!`)
  }

  const getSimulatedPrice = (id) => {
    const numericId = parseInt(id) || 100
    const price = (numericId % 15) + 7.99
    return `$${price.toFixed(2)}`
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Basic Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold text-zinc-900 tracking-tight">Shandar Kitchen</h1>
        <p className="text-sm text-zinc-500 mt-1">Enjoy authentic recipes and delicious meals.</p>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-b border-zinc-200 pb-4 mb-6">
        {/* Category Pills (Vibrant & Visual scrollable list) */}
        <div className="flex items-center space-x-3 w-full md:w-auto overflow-x-auto pb-1 scrollbar-none">
          <span className="text-sm font-bold text-zinc-800 whitespace-nowrap">Category:</span>
          {!isCatsLoading && (
            <div className="flex space-x-2">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.strCategory && !searchQuery;
                return (
                  <button
                    key={cat.idCategory}
                    onClick={() => {
                      setSelectedCategory(cat.strCategory)
                      setSearchParams({ category: cat.strCategory })
                      setSearchQuery('')
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all whitespace-nowrap border cursor-pointer ${
                      isActive
                        ? 'bg-amber-500 text-zinc-950 border-amber-500 shadow-sm'
                        : 'bg-zinc-100 hover:bg-zinc-200 border-zinc-200 text-zinc-700'
                    }`}
                  >
                    {cat.strCategory}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Search Field */}
        <div className="w-full md:w-auto">
          <input
            type="text"
            placeholder="Search food item..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              if (selectedCategory) setSelectedCategory('')
            }}
            className="border border-zinc-300 rounded px-3 py-1.5 text-sm w-full md:w-64 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Product List Grid */}
      {isMealsLoading ? (
        <div className="text-center py-12 text-sm text-zinc-500">Loading meals...</div>
      ) : isError ? (
        <div className="text-center py-12 text-sm text-red-600 font-semibold">Error loading meals list.</div>
      ) : meals.length === 0 ? (
        <div className="text-center py-12 text-sm text-zinc-500">No meals found.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {meals.map((meal) => (
            <Link
              key={meal.idMeal}
              to={`/meal/${meal.idMeal}`}
              className="group border border-zinc-200 rounded-lg overflow-hidden bg-white hover:border-amber-500 transition-colors flex flex-col justify-between"
            >
              <div>
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className="w-full h-48 object-cover group-hover:opacity-95 transition-opacity"
                />
                <div className="p-4 grow">
                  {/* Vibrant Category Tag */}
                  <span className="inline-block bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2 py-0.5 rounded tracking-wide uppercase mb-1.5">
                    {isSearching ? 'Search' : selectedCategory}
                  </span>
                  <h3 className="font-extrabold text-zinc-900 group-hover:text-amber-600 transition-colors line-clamp-1">
                    {meal.strMeal}
                  </h3>
                  <p className="text-sm font-bold text-zinc-800 mt-1">
                    {getSimulatedPrice(meal.idMeal)}
                  </p>
                </div>
              </div>
              <div className="p-4 pt-0">
                <button
                  onClick={(e) => handleAddToOrder(e, meal.strMeal)}
                  className="w-full py-1.5 bg-amber-500 hover:bg-amber-600 text-zinc-900 font-semibold text-sm rounded transition-colors"
                >
                  Add to Order
                </button>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default Home