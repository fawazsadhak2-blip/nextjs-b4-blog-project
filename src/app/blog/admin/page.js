"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const emptyForm = {
  blog_title: "",
  blog_short_description: "",
  blog_content: "",
  blog_created_by: "",
  blog_created_profile_url: "",
  is_public: false,
};

export default function AdminPage() {
  const [mounted, setMounted] = useState(false);
  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadBlogs() {
    try {
      setLoading(true);
      const res = await fetch("/api/blog");
      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to load blogs");
      }

      setBlogs(result.data ?? []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setMounted(true);
    loadBlogs();
  }, []);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-teal-50 via-amber-50 to-rose-50">
        <p className="text-slate-600">Loading admin...</p>
      </div>
    );
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function startEdit(blog) {
    setEditingId(blog.blog_id);
    setForm({
      blog_title: blog.blog_title,
      blog_short_description: blog.blog_short_description,
      blog_content: blog.blog_content,
      blog_created_by: blog.blog_created_by,
      blog_created_profile_url: blog.blog_created_profile_url,
      is_public: blog.is_public,
    });
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
    setMessage("");
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const url = editingId ? `/api/blog/${editingId}` : "/api/blog";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || result.message || "Request failed");
      }

      setMessage(result.message);
      resetForm();
      await loadBlogs();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id, title) {
    const ok = window.confirm(`Delete "${title}"? This cannot be undone.`);
    if (!ok) return;

    setError("");
    setMessage("");

    try {
      const res = await fetch(`/api/blog/${id}`, { method: "DELETE" });
      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || result.message || "Delete failed");
      }

      setMessage(result.message);

      if (editingId === id) {
        resetForm();
      }

      await loadBlogs();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-teal-50 via-amber-50 to-rose-50">
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-teal-300/40 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-32 h-80 w-80 rounded-full bg-amber-300/35 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 inline-block rounded-lg bg-gradient-to-r from-teal-500 to-cyan-500 px-3 py-1 text-sm font-semibold text-white">
              Admin
            </p>
            <h1 className="bg-gradient-to-r from-teal-700 via-amber-600 to-rose-600 bg-clip-text text-4xl font-extrabold text-transparent">
              Manage Blogs
            </h1>
            <p className="mt-2 text-slate-600">
              Create, update, and delete blog posts
            </p>
          </div>
          <Link
            href="/blog"
            className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-teal-700 shadow-sm transition hover:bg-teal-50"
          >
            ← View public blog
          </Link>
        </div>

        {message && (
          <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-800">
            {message}
          </div>
        )}
        {error && (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-rose-800">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/80 bg-white/85 p-6 shadow-md backdrop-blur lg:col-span-2"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                {editingId ? "Update blog" : "Create blog"}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-sm font-medium text-slate-500 hover:text-slate-800"
                >
                  Cancel edit
                </button>
              )}
            </div>

            <div className="space-y-4">
              <Field
                label="Title"
                name="blog_title"
                value={form.blog_title}
                onChange={handleChange}
                required
              />
              <Field
                label="Short description"
                name="blog_short_description"
                value={form.blog_short_description}
                onChange={handleChange}
                required
              />
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Content
                </span>
                <textarea
                  name="blog_content"
                  value={form.blog_content}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none ring-teal-400 transition focus:ring-2"
                />
              </label>
              <Field
                label="Author name"
                name="blog_created_by"
                value={form.blog_created_by}
                onChange={handleChange}
                required
              />
              <Field
                label="Author profile image URL"
                name="blog_created_profile_url"
                value={form.blog_created_profile_url}
                onChange={handleChange}
                required
              />
              <label className="flex items-center gap-3 rounded-xl bg-teal-50 px-3 py-3">
                <input
                  type="checkbox"
                  name="is_public"
                  checked={form.is_public}
                  onChange={handleChange}
                  className="h-4 w-4 accent-teal-600"
                />
                <span className="text-sm font-semibold text-teal-800">
                  Make this blog public
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 px-4 py-3 font-bold text-white shadow-sm transition hover:from-teal-600 hover:to-cyan-600 disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update blog"
                  : "Create blog"}
            </button>
          </form>

          <div className="rounded-2xl border border-white/80 bg-white/85 p-6 shadow-md backdrop-blur lg:col-span-3">
            <h2 className="mb-5 text-xl font-bold text-slate-900">
              All blogs ({blogs.length})
            </h2>

            {loading ? (
              <p className="text-slate-500">Loading blogs...</p>
            ) : blogs.length === 0 ? (
              <p className="rounded-xl border border-dashed border-teal-300 bg-teal-50/50 py-10 text-center text-slate-500">
                No blogs yet. Create your first one.
              </p>
            ) : (
              <div className="space-y-4">
                {blogs.map((blog) => (
                  <div
                    key={blog.blog_id}
                    className="rounded-xl border border-slate-100 bg-gradient-to-r from-white to-slate-50 p-4 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <h3 className="font-bold text-slate-900">
                            {blog.blog_title}
                          </h3>
                          <span
                            className={`rounded-lg px-2 py-0.5 text-xs font-semibold ${
                              blog.is_public
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {blog.is_public ? "Public" : "Private"}
                          </span>
                        </div>
                        <p className="line-clamp-2 text-sm text-slate-600">
                          {blog.blog_short_description}
                        </p>
                        <p className="mt-2 text-xs text-slate-400">
                          By {blog.blog_created_by}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(blog)}
                          className="rounded-lg bg-amber-100 px-3 py-1.5 text-sm font-semibold text-amber-800 transition hover:bg-amber-200"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(blog.blog_id, blog.blog_title)
                          }
                          className="rounded-lg bg-rose-100 px-3 py-1.5 text-sm font-semibold text-rose-800 transition hover:bg-rose-200"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, name, value, onChange, required = false }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-slate-700">
        {label}
      </span>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none ring-teal-400 transition focus:ring-2"
      />
    </label>
  );
}
