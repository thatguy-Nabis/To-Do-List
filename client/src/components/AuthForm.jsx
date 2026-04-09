import { useState } from "react";

const initialValues = {
  name: "",
  email: "",
  password: "",
};

function AuthForm({ mode, onSubmit, isLoading }) {
  const [formData, setFormData] = useState(initialValues);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload =
      mode === "signup"
        ? formData
        : { email: formData.email, password: formData.password };

    await onSubmit(payload);

    setFormData((prev) => ({
      ...initialValues,
      name: prev.name,
    }));
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <h2>{mode === "signup" ? "Create account" : "Welcome back"}</h2>
      <p className="muted">
        {mode === "signup"
          ? "Sign up to save your tasks."
          : "Log in to manage your tasks."}
      </p>

      {mode === "signup" && (
        <label>
          Name
          <input
            name="name"
            type="text"
            placeholder="Jane Doe"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>
      )}

      <label>
        Email
        <input
          name="email"
          type="email"
          placeholder="jane@example.com"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Password
        <input
          name="password"
          type="password"
          placeholder="Minimum 6 characters"
          value={formData.password}
          onChange={handleChange}
          required
          minLength={6}
        />
      </label>

      <button className="primary-button" type="submit" disabled={isLoading}>
        {isLoading
          ? "Please wait..."
          : mode === "signup"
            ? "Sign up"
            : "Login"}
      </button>
    </form>
  );
}

export default AuthForm;
