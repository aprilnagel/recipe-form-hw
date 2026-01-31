import { useState } from "react";
import "./RecipeSubmissionForm.css";

const RecipeSubmissionForm = () => {
  const initialForm = {
    title: "",
    description: "",
    servings: "",
    difficulty: "",
    category: "",
    cuisine: "",
    imageUrl: "",
    ingredients: [
      { name: "", quantity: "", unit: "" }
    ]
  };

  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedRecipe, setSubmittedRecipe] = useState(null);

  // -------------------------
  // VALIDATION
  // -------------------------
  const validateField = (name, value) => {
    switch (name) {
      case "title":
        if (!value || value.length < 3 || value.length > 50)
          return "Title must be 3–50 characters.";
        break;
      case "description":
        if (!value || value.length < 10 || value.length > 500)
          return "Description must be 10–500 characters.";
        break;
      case "servings":
        if (!value || value < 1 || value > 20)
          return "Servings must be between 1 and 20.";
        break;
      case "difficulty":
      case "category":
      case "cuisine":
        if (!value) return "This field is required.";
        break;
      case "imageUrl":
        if (!value.startsWith("http")) return "Must be a valid URL.";
        break;
      default:
        return "";
    }
  };

  const validateIngredient = (ingredient) => {
    const ingredientErrors = {};

    if (!ingredient.name || ingredient.name.length < 2)
      ingredientErrors.name = "Name must be at least 2 characters.";

    if (!ingredient.quantity || ingredient.quantity < 0.1)
      ingredientErrors.quantity = "Quantity must be at least 0.1.";

    if (!ingredient.unit)
      ingredientErrors.unit = "Unit is required.";

    return ingredientErrors;
  };

  // -------------------------
  // HANDLERS
  // -------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    setErrors(prev => ({
      ...prev,
      [name]: validateField(name, value)
    }));
  };

  const handleIngredientChange = (index, field, value) => {
    const updated = [...formData.ingredients];
    updated[index][field] = value;

    setFormData(prev => ({
      ...prev,
      ingredients: updated
    }));
  };

  const addIngredient = () => {
    setFormData(prev => ({
      ...prev,
      ingredients: [...prev.ingredients, { name: "", quantity: "", unit: "" }]
    }));
  };

  const removeIngredient = (index) => {
    const updated = formData.ingredients.filter((_, i) => i !== index);
    setFormData(prev => ({
      ...prev,
      ingredients: updated
    }));
  };

  // -------------------------
  // SUBMIT
  // -------------------------
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    Object.keys(formData).forEach(key => {
      if (key !== "ingredients") {
        const error = validateField(key, formData[key]);
        if (error) newErrors[key] = error;
      }
    });

    const ingredientErrors = formData.ingredients.map(ing => validateIngredient(ing));
    if (ingredientErrors.some(err => Object.keys(err).length > 0)) {
      newErrors.ingredients = ingredientErrors;
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setSubmittedRecipe(formData);
    setFormData(initialForm);
  };

  return (
    <div className="recipe-form-container">
      <h2>Recipe Submission Form</h2>

      <form onSubmit={handleSubmit} className="recipe-form">

        {/* TITLE */}
        <label>Recipe Title</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
        />
        {errors.title && <p className="error">{errors.title}</p>}

        {/* DESCRIPTION */}
        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
        {errors.description && <p className="error">{errors.description}</p>}

        {/* SERVINGS */}
        <label>Servings</label>
        <input
          type="number"
          name="servings"
          value={formData.servings}
          onChange={handleChange}
        />
        {errors.servings && <p className="error">{errors.servings}</p>}

        {/* DROPDOWNS */}
        <label>Difficulty</label>
        <select name="difficulty" value={formData.difficulty} onChange={handleChange}>
          <option value="">Select</option>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>
        {errors.difficulty && <p className="error">{errors.difficulty}</p>}

        <label>Category</label>
        <select name="category" value={formData.category} onChange={handleChange}>
          <option value="">Select</option>
          <option>Appetizer</option>
          <option>Main Course</option>
          <option>Dessert</option>
          <option>Side Dish</option>
          <option>Beverage</option>
        </select>
        {errors.category && <p className="error">{errors.category}</p>}

        <label>Cuisine</label>
        <select name="cuisine" value={formData.cuisine} onChange={handleChange}>
          <option value="">Select</option>
          <option>American</option>
          <option>Italian</option>
          <option>Mexican</option>
          <option>Asian</option>
          <option>Mediterranean</option>
          <option>Other</option>
        </select>
        {errors.cuisine && <p className="error">{errors.cuisine}</p>}

        {/* IMAGE URL */}
        <label>Recipe Image URL</label>
        <input
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
        />
        {errors.imageUrl && <p className="error">{errors.imageUrl}</p>}

        {/* INGREDIENTS */}
        <h3>Ingredients</h3>
        {formData.ingredients.map((ing, index) => (
          <div key={index} className="ingredient-row">
            <input
              placeholder="Name"
              value={ing.name}
              onChange={(e) => handleIngredientChange(index, "name", e.target.value)}
            />
            <input
              placeholder="Qty"
              type="number"
              value={ing.quantity}
              onChange={(e) => handleIngredientChange(index, "quantity", e.target.value)}
            />
            <select
              value={ing.unit}
              onChange={(e) => handleIngredientChange(index, "unit", e.target.value)}
            >
              <option value="">Unit</option>
              <option>cups</option>
              <option>tablespoons</option>
              <option>teaspoons</option>
              <option>ounces</option>
              <option>pounds</option>
              <option>grams</option>
              <option>pieces</option>
            </select>

            {formData.ingredients.length > 1 && (
              <button type="button" onClick={() => removeIngredient(index)}>
                Remove
              </button>
            )}

            {errors.ingredients &&
              errors.ingredients[index] &&
              Object.values(errors.ingredients[index]).map((err, i) => (
                <p key={i} className="error">{err}</p>
              ))}
          </div>
        ))}

        <button type="button" onClick={addIngredient}>
          Add Ingredient
        </button>

        <button type="submit" className="submit-btn">Submit Recipe</button>
      </form>

      {/* SUCCESS CARD */}
      {submittedRecipe && (
        <div className="recipe-card">
          <h2>{submittedRecipe.title}</h2>
          <img src={submittedRecipe.imageUrl} alt="recipe" />
          <p>{submittedRecipe.description}</p>
          <p><strong>Servings:</strong> {submittedRecipe.servings}</p>
          <p><strong>Difficulty:</strong> {submittedRecipe.difficulty}</p>
          <p><strong>Category:</strong> {submittedRecipe.category}</p>
          <p><strong>Cuisine:</strong> {submittedRecipe.cuisine}</p>

          <h3>Ingredients</h3>
          <ul>
            {submittedRecipe.ingredients.map((ing, i) => (
              <li key={i}>
                {ing.quantity} {ing.unit} {ing.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default RecipeSubmissionForm;