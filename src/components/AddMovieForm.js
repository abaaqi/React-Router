import React, { useState } from "react";

const AddMovieForm = ({ onAddMovie }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
    trailerURL: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Title is required.";
    if (!formData.description.trim())
      newErrors.description = "Description is required.";
    if (!formData.posterURL.trim())
      newErrors.posterURL = "Poster URL is required.";
    if (
      !formData.rating ||
      isNaN(formData.rating) ||
      formData.rating < 0 ||
      formData.rating > 10
    )
      newErrors.rating = "Rating must be a number between 0 and 10.";
    if (!formData.trailerURL.trim())
      newErrors.trailerURL = "Trailer URL is required.";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onAddMovie(formData);
    setFormData({
      title: "",
      description: "",
      posterURL: "",
      rating: "",
      trailerURL: "",
    });
  };

  return (
    <div className="add-movie-form">
      <h2>🎬 Add New Movie</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Movie title..."
            className={errors.title ? "input-error" : ""}
          />
          {errors.title && <span className="error-msg">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Movie description..."
            rows="4"
            className={errors.description ? "input-error" : ""}
          />
          {errors.description && (
            <span className="error-msg">{errors.description}</span>
          )}
        </div>

        <div className="form-group">
          <label>Poster URL *</label>
          <input
            type="text"
            name="posterURL"
            value={formData.posterURL}
            onChange={handleChange}
            placeholder="https://example.com/poster.jpg"
            className={errors.posterURL ? "input-error" : ""}
          />
          {errors.posterURL && (
            <span className="error-msg">{errors.posterURL}</span>
          )}
        </div>

        <div className="form-group">
          <label>Trailer URL (YouTube Embed) *</label>
          <input
            type="text"
            name="trailerURL"
            value={formData.trailerURL}
            onChange={handleChange}
            placeholder="https://www.youtube.com/embed/VIDEO_ID"
            className={errors.trailerURL ? "input-error" : ""}
          />
          {errors.trailerURL && (
            <span className="error-msg">{errors.trailerURL}</span>
          )}
          <small className="form-hint">
            💡 Use YouTube embed format: https://www.youtube.com/embed/VIDEO_ID
          </small>
        </div>

        <div className="form-group">
          <label>Rating (0-10) *</label>
          <input
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            placeholder="e.g. 8.5"
            min="0"
            max="10"
            step="0.1"
            className={errors.rating ? "input-error" : ""}
          />
          {errors.rating && <span className="error-msg">{errors.rating}</span>}
        </div>

        <button type="submit" className="submit-btn">
          ✓ Add Movie
        </button>
      </form>
    </div>
  );
};

export default AddMovieForm;
