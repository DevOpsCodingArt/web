import React, { useState } from "react";

export default function ProfileForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    dob: "",
    image: null,
    document: null,
  });
  const [preview, setPreview] = useState(null);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  function validate() {
    const newErrors = {};
    if (!form.name) newErrors.name = "Full Name is required.";
    if (!form.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      newErrors.email = "Valid Email is required.";
    // removed phone validation
    if (!form.dob) newErrors.dob = "Date of Birth is required.";
    // removed country/city validation
    if (!form.image) newErrors.image = "Profile Image is required.";
    if (!form.document) newErrors.document = "Document is required.";
    return newErrors;
  }

  function handleChange(e) {
    const { name, value, files } = e.target;
    if (name === "image" && files.length) {
      setForm({ ...form, image: files[0] });
      setPreview(URL.createObjectURL(files[0]));
    } else if (name === "document" && files.length) {
      setForm({ ...form, document: files[0] });
    } else {
      setForm({ ...form, [name]: value });
      if (name === "country") setForm((f) => ({ ...f, city: "" }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      // Prepare FormData
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("dob", form.dob);
      formData.append("image", form.image);
      formData.append("document", form.document);

      try {
        const response = await fetch("http://localhost:3000/upload", {
          method: "POST",
          body: formData,
        });
        if (response.ok) {
          setSuccess(true);
          // Optionally reset form
          setForm({
            name: "",
            email: "",
            dob: "",
            image: null,
            document: null,
          });
          setPreview(null);
        } else {
          setSuccess(false);
          // Optionally handle server errors
        }
      } catch (error) {
        setSuccess(false);
        // Optionally handle network errors
      }
    } else {
      setSuccess(false);
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 pt-24 pb-16">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          Profile Form
        </h2>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
          encType="multipart/form-data"
        >
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className={`border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
              errors.name ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.name && (
            <span className="text-red-500 text-sm">{errors.name}</span>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className={`border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.email && (
            <span className="text-red-500 text-sm">{errors.email}</span>
          )}

          <input
            type="date"
            name="dob"
            value={form.dob}
            onChange={handleChange}
            className={`border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
              errors.dob ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.dob && (
            <span className="text-red-500 text-sm">{errors.dob}</span>
          )}

          <div className="flex flex-col gap-2">
            <label className="font-medium text-gray-700">Profile Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className={`border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                errors.image ? "border-red-500" : "border-gray-300"
              }`}
            />
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="h-20 w-20 rounded-full object-cover border mt-2 mx-auto"
              />
            )}
            {errors.image && (
              <span className="text-red-500 text-sm">{errors.image}</span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-medium text-gray-700">Document</label>
            <input
              type="file"
              name="document"
              accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
              onChange={handleChange}
              className={`border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                errors.document ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.document && (
              <span className="text-red-500 text-sm">{errors.document}</span>
            )}
          </div>

          <button
            type="submit"
            className="mt-4 px-6 py-3 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition font-semibold text-lg"
          >
            Submit
          </button>
        </form>
        {success && (
          <div className="mt-6 p-4 bg-green-100 text-green-700 rounded-lg text-center">
            <h3 className="font-bold text-lg mb-2">Profile Submitted!</h3>
            <div className="text-left">
              <p>
                <strong>Name:</strong> {form.name}
              </p>
              <p>
                <strong>Email:</strong> {form.email}
              </p>
              <p>
                <strong>Date of Birth:</strong> {form.dob}
              </p>
              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="h-16 w-16 rounded-full object-cover border mt-2"
                />
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
