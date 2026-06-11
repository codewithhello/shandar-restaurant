import React, { useState } from 'react'
import { useParams, Link } from 'react-router'
import { toast } from 'react-toastify'
import { useGetMealDetailsQuery } from '../services/mealApi'

const MealDetails = () => {
  const { id } = useParams()
  const { data: meal, isLoading, error } = useGetMealDetailsQuery(id)
  const [quantity, setQuantity] = useState(1)

  if (isLoading) {
    return <div className="text-center py-12 text-sm text-zinc-500">Loading recipe details...</div>
  }

  if (error || !meal) {
    return (
      <div className="max-w-md mx-auto py-12 text-center">
        <p className="text-red-600 font-semibold">Failed to load recipe details.</p>
        <Link to="/" className="text-sm text-amber-600 hover:underline mt-4 inline-block">
          ← Back to Menu
        </Link>
      </div>
    )
  }

  // Extract ingredients
  const ingredients = []
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]
    const measure = meal[`strMeasure${i}`]
    if (ingredient && ingredient.trim() !== '') {
      ingredients.push(`${ingredient.trim()} - ${measure ? measure.trim() : ''}`)
    }
  }

  const handleAddToOrder = () => {
    toast.success(`Added ${quantity}x ${meal.strMeal} to order!`)
  }

  const getSimulatedPrice = (id) => {
    const numericId = parseInt(id) || 100
    const basePrice = (numericId % 15) + 7.99
    return (basePrice * quantity).toFixed(2)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/" className="text-xs text-zinc-500 hover:text-amber-600 block mb-6">
        ← Back to Menu
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left column: Image & Info */}
        <div className="space-y-6">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full h-80 object-cover rounded-lg border border-zinc-200"
          />
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider">
                {meal.strCategory}
              </span>
              <span className="bg-zinc-100 text-zinc-700 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                {meal.strArea}
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-zinc-900 tracking-tight leading-tight">
              {meal.strMeal}
            </h1>
          </div>

          <div className="border border-zinc-200 rounded-lg p-4 bg-zinc-50 space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs text-zinc-500 block">Total Price:</span>
                <span className="text-xl font-bold text-zinc-900">${getSimulatedPrice(meal.idMeal)}</span>
              </div>
              <div className="flex items-center border border-zinc-300 rounded bg-white overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-2 py-1 text-sm bg-zinc-100 hover:bg-zinc-200"
                >
                  -
                </button>
                <span className="px-3 text-sm font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-2 py-1 text-sm bg-zinc-100 hover:bg-zinc-200"
                >
                  +
                </button>
              </div>
            </div>
            <button
              onClick={handleAddToOrder}
              className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-zinc-900 font-semibold rounded text-sm transition-colors"
            >
              Add to Order
            </button>
          </div>

          {meal.strYoutube && (
            <div className="text-sm">
              <span className="font-semibold">Tutorial Link: </span>
              <a
                href={meal.strYoutube}
                target="_blank"
                rel="noreferrer"
                className="text-amber-600 hover:underline"
              >
                Watch recipe video on YouTube →
              </a>
            </div>
          )}
        </div>

        {/* Right column: Ingredients & Instructions */}
        <div className="space-y-6">
          <div>
            <h3 className="font-bold text-lg text-zinc-900 border-b border-zinc-200 pb-2 mb-3">
              Ingredients
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-zinc-700">
              {ingredients.map((ing, idx) => (
                <li key={idx}>{ing}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg text-zinc-900 border-b border-zinc-200 pb-2 mb-3">
              Instructions
            </h3>
            <p className="text-sm text-zinc-700 whitespace-pre-line leading-relaxed">
              {meal.strInstructions}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MealDetails
