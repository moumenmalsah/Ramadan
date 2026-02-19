import React, { useState } from 'react';
import { ChefHat, Flame, Clock, RefreshCw, Loader2, Utensils } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { Recipe } from '../types';

const RecipeCorner: React.FC = () => {
  const [ingredients, setIngredients] = useState('');
  const [mealType, setMealType] = useState<'iftar' | 'suhoor'>('iftar');
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setRecipe(null);
    const result = await geminiService.generateRecipe(ingredients, mealType);
    setRecipe(result);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
        <div className="flex items-center space-x-3 mb-6">
          <ChefHat className="h-6 w-6 text-orange-400" />
          <h2 className="text-xl font-bold text-white">Smart Kitchen</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              What ingredients do you have? (Optional)
            </label>
            <input
              type="text"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="e.g., chicken, rice, yogurt..."
              className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">Meal Type</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setMealType('iftar')}
                className={`flex items-center justify-center space-x-2 rounded-xl border py-3 transition-colors ${
                  mealType === 'iftar'
                    ? 'border-orange-500 bg-orange-500/10 text-orange-400'
                    : 'border-white/10 bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                <Utensils className="h-4 w-4" />
                <span>Iftar</span>
              </button>
              <button
                onClick={() => setMealType('suhoor')}
                className={`flex items-center justify-center space-x-2 rounded-xl border py-3 transition-colors ${
                  mealType === 'suhoor'
                    ? 'border-orange-500 bg-orange-500/10 text-orange-400'
                    : 'border-white/10 bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                <Utensils className="h-4 w-4" />
                <span>Suhoor</span>
              </button>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full flex items-center justify-center space-x-2 rounded-xl bg-orange-600 py-3 font-semibold text-white transition-colors hover:bg-orange-500 disabled:bg-gray-700"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <RefreshCw className="h-5 w-5" />}
            <span>{loading ? 'Thinking...' : 'Generate Recipe'}</span>
          </button>
        </div>
      </div>

      {recipe && (
        <div className="animate-fade-in overflow-hidden rounded-2xl bg-white text-gray-900 shadow-xl">
          <div className="bg-orange-100 p-6">
            <h3 className="text-2xl font-serif font-bold text-orange-900">{recipe.name}</h3>
            <p className="mt-2 text-orange-800/80">{recipe.description}</p>
            
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-orange-900">
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{recipe.prepTime}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Flame className="h-4 w-4" />
                <span>{recipe.calories ? `${recipe.calories} kcal` : 'N/A'}</span>
              </div>
              <div className="flex items-center space-x-1">
                <ChefHat className="h-4 w-4" />
                <span className="capitalize">{recipe.difficulty}</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2">
            <div className="border-b md:border-b-0 md:border-r border-orange-100 p-6">
              <h4 className="mb-4 font-bold uppercase tracking-wider text-orange-900 text-sm">Ingredients</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-orange-400"></span>
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6">
              <h4 className="mb-4 font-bold uppercase tracking-wider text-orange-900 text-sm">Instructions</h4>
              <ol className="space-y-4 text-sm text-gray-700">
                {recipe.instructions.map((step, i) => (
                  <li key={i} className="flex space-x-3">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-800">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeCorner;
