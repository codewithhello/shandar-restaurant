import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const mealApi = createApi({
  reducerPath: 'mealApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://www.themealdb.com/api/json/v1/1' }),
  endpoints: (builder) => ({
    getCategories: builder.query({
      query: () => '/categories.php',
      transformResponse: (response) => response.categories || [],
    }),
    getMealsByCategory: builder.query({
      query: (category) => `/filter.php?c=${category}`,
      transformResponse: (response) => response.meals || [],
    }),
    getMealDetails: builder.query({
      query: (id) => `/lookup.php?i=${id}`,
      transformResponse: (response) => response.meals?.[0] || null,
    }),
    searchMeals: builder.query({
      query: (searchTerm = '') => `/search.php?s=${searchTerm}`,
      transformResponse: (response) => response.meals || [],
    }),
  }),
})

export const {
  useGetCategoriesQuery,
  useGetMealsByCategoryQuery,
  useGetMealDetailsQuery,
  useSearchMealsQuery,
} = mealApi
