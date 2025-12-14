// client/src/pages/Contact.jsx
// Contact Us page with contact details and a simple form.

import { useForm } from "react-hook-form";
import api from "../services/api";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await api.post("/misc/contact", data);
      reset();
    } catch (err) {
      console.error("Failed to send message", err);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 text-sm">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold mb-2">Contact us</h1>
        <p className="text-slate-500">
          Have a question about your order, products, or anything else? Reach
          out using the form below or via the contact details on this page.
        </p>
      </header>

      <div className="grid md:grid-cols-[minmax(0,1.2fr),minmax(0,0.9fr)] gap-8">
        {/* Contact form */}
        <section aria-label="Contact form">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
            noValidate
          >
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-medium mb-1"
              >
                Full name
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                {...register("name", {
                  required: "Name is required",
                  minLength: {
                    value: 2,
                    message: "Name must be at least 2 characters",
                  },
                })}
                className="w-full border border-slate-300 dark:border-slate-700 rounded px-3 py-2 text-sm bg-white dark:bg-slate-950"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium mb-1"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
