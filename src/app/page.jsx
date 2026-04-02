'use client';

import { useState, useMemo } from 'react';
import recipesData from '../data/recipes.json';
import RecipeList from '../app/components/RecipeList.jsx';
import styles from './page.module.css';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIngredients, setSelectedIngredients] = useState([]);

  // Ingrédients uniques
  const allIngredients = useMemo(() => {
    const ingredientsSet = new Set();
    recipesData.forEach((recipe) => {
      recipe.ingredients.forEach((ing) => ingredientsSet.add(ing));
    });
    return Array.from(ingredientsSet).sort();
  }, []);

  // Filtrage
  const filteredRecipes = useMemo(() => {
    return recipesData.filter((recipe) => {
      const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            recipe.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesIngredients = selectedIngredients.length === 0 ||
                                 selectedIngredients.every(ing => recipe.ingredients.includes(ing));
      return matchesSearch && matchesIngredients;
    });
  }, [searchTerm, selectedIngredients]);

  const toggleIngredient = (ingredient) => {
    setSelectedIngredients(prev =>
      prev.includes(ingredient)
        ? prev.filter(i => i !== ingredient)
        : [...prev, ingredient]
    );
  };

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Recipe Book</h1>
      </header>
      <main className={styles.main}>
        {/* Barre de recherche + filtres */}
        <div className={styles.searchSection}>
          <input
            type="text"
            placeholder="Rechercher par nom ou catégorie..."
            className={styles.searchInput}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className={styles.filters}>
            <h3>Filtres ingrédients</h3>
            <div className={styles.checkboxGroup}>
              {allIngredients.map((ingredient) => (
                <label key={ingredient} className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={selectedIngredients.includes(ingredient)}
                    onChange={() => toggleIngredient(ingredient)}
                  />
                  {ingredient}
                </label>
              ))}
            </div>
            {selectedIngredients.length > 0 && (
              <button
                onClick={() => setSelectedIngredients([])}
                className={styles.clearFilters}
              >
                Effacer filtres
              </button>
            )}
          </div>
        </div>

        <RecipeList recipes={filteredRecipes} />
      </main>
    </div>
  );
}