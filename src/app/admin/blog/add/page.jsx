"use client";

import { useState, useEffect } from "react";
import useUser from "@/utils/useUser";
import useUpload from "@/utils/useUpload";
import {
  Save,
  ArrowLeft,
  Image,
  Eye,
  EyeOff,
  FileText,
  Type,
  AlignLeft,
} from "lucide-react";

export default function AdminBlogAddPage() {
  const { data: user, loading: userLoading } = useUser();
  const [upload, { loading: uploadLoading }] = useUpload();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    excerpt: "",
    image_url: "",
    status: "draft",
    slug: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  // Check admin access
  useEffect(() => {
    const checkAdminAccess = async () => {
      if (userLoading) return;

      if (!user) {
        window.location.href = "/account/signin";
        return;
      }

      try {
        const response = await fetch("/api/admin/check");
        if (!response.ok) {
          window.location.href = "/";
          return;
        }
      } catch (error) {
        console.error("Admin check error:", error);
        window.location.href = "/";
      }
    };

    checkAdminAccess();
  }, [user, userLoading]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Auto-generate slug from title
    if (name === "title" && !formData.slug) {
      const autoSlug = value
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-");
      setFormData((prev) => ({
        ...prev,
        slug: autoSlug,
      }));
    }
  };

  // Handle image upload
  const handleImageUpload = async () => {
    if (!imageUrl.trim()) {
      setError("Please enter an image URL");
      return;
    }

    try {
      const { url, error: uploadError } = await upload({ url: imageUrl });

      if (uploadError) {
        setError(uploadError);
        return;
      }

      setFormData((prev) => ({
        ...prev,
        image_url: url,
      }));
      setImageUrl("");
      setSuccess("Image uploaded successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (error) {
      console.error("Image upload error:", error);
      setError("Failed to upload image");
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.content.trim()) {
      setError("Title and content are required");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/admin/blog/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create blog post");
      }

      const result = await response.json();
      setSuccess("Blog post created successfully!");

      // Redirect to blog list after a short delay
      setTimeout(() => {
        window.location.href = "/admin/blog";
      }, 1500);
    } catch (error) {
      console.error("Create blog post error:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Generate preview content
  const previewContent = formData.content
    .split("\n")
    .map((paragraph, index) => (
      <p key={index} className="mb-4 leading-relaxed">
        {paragraph}
      </p>
    ));

  if (userLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#121212] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FFD700] mx-auto mb-4"></div>
          <p className="text-[#7B7B7B] dark:text-[#A0A0A0]">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212]">
      {/* Header */}
      <header className="bg-white dark:bg-[#1E1E1E] border-b border-[#E9EBF0] dark:border-[#333333] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => (window.location.href = "/admin/blog")}
              className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-all duration-300"
            >
              <ArrowLeft className="w-5 h-5 text-[#7B7B7B] dark:text-[#A0A0A0]" />
            </button>
            <div>
              <h1
                className="text-black dark:text-white font-bold text-2xl"
                style={{
                  fontFamily:
                    'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Create New Blog Post
              </h1>
              <p
                className="text-[#7B7B7B] dark:text-[#A0A0A0] mt-1"
                style={{
                  fontFamily:
                    'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Write and publish a new blog post
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowPreview(!showPreview)}
              className="flex items-center gap-2 bg-gray-100 dark:bg-[#2A2A2A] hover:bg-gray-200 dark:hover:bg-[#333333] text-black dark:text-white px-4 py-2 rounded-lg transition-all duration-300"
              style={{
                fontFamily:
                  'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              {showPreview ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
              {showPreview ? "Hide Preview" : "Show Preview"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Success/Error Messages */}
        {success && (
          <div className="mb-6 p-4 bg-green-100 dark:bg-green-900 border border-green-200 dark:border-green-700 rounded-lg">
            <p className="text-green-800 dark:text-green-200">{success}</p>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 bg-red-100 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg">
            <p className="text-red-800 dark:text-red-200">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div>
                <label
                  className="flex items-center gap-2 text-black dark:text-white font-semibold mb-3"
                  style={{
                    fontFamily:
                      'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  <Type className="w-5 h-5" />
                  Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Enter blog post title..."
                  required
                  className="w-full bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                  style={{
                    fontFamily:
                      'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                />
              </div>

              {/* Slug */}
              <div>
                <label
                  className="flex items-center gap-2 text-black dark:text-white font-semibold mb-3"
                  style={{
                    fontFamily:
                      'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  <FileText className="w-5 h-5" />
                  URL Slug
                </label>
                <input
                  type="text"
                  name="slug"
                  value={formData.slug}
                  onChange={handleInputChange}
                  placeholder="url-friendly-slug"
                  className="w-full bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                  style={{
                    fontFamily:
                      'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                />
                <p
                  className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm mt-2"
                  style={{
                    fontFamily:
                      'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  Leave empty to auto-generate from title
                </p>
              </div>

              {/* Excerpt */}
              <div>
                <label
                  className="flex items-center gap-2 text-black dark:text-white font-semibold mb-3"
                  style={{
                    fontFamily:
                      'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  <AlignLeft className="w-5 h-5" />
                  Excerpt
                </label>
                <textarea
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={handleInputChange}
                  placeholder="Brief description of the blog post..."
                  rows={3}
                  className="w-full bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700] resize-vertical"
                  style={{
                    fontFamily:
                      'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                />
              </div>

              {/* Content */}
              <div>
                <label
                  className="flex items-center gap-2 text-black dark:text-white font-semibold mb-3"
                  style={{
                    fontFamily:
                      'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  <FileText className="w-5 h-5" />
                  Content *
                </label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  placeholder="Write your blog post content here..."
                  required
                  rows={12}
                  className="w-full bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700] resize-vertical"
                  style={{
                    fontFamily:
                      'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                />
              </div>

              {/* Image Upload */}
              <div>
                <label
                  className="flex items-center gap-2 text-black dark:text-white font-semibold mb-3"
                  style={{
                    fontFamily:
                      'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  <Image className="w-5 h-5" />
                  Featured Image
                </label>
                <div className="flex gap-3">
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Enter image URL..."
                    className="flex-1 bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                    style={{
                      fontFamily:
                        'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleImageUpload}
                    disabled={uploadLoading || !imageUrl.trim()}
                    className="bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300 disabled:opacity-50"
                    style={{
                      fontFamily:
                        'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                    }}
                  >
                    {uploadLoading ? "Uploading..." : "Upload"}
                  </button>
                </div>
                {formData.image_url && (
                  <div className="mt-3">
                    <img
                      src={formData.image_url}
                      alt="Featured"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>
                )}
              </div>

              {/* Status */}
              <div>
                <label
                  className="flex items-center gap-2 text-black dark:text-white font-semibold mb-3"
                  style={{
                    fontFamily:
                      'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                  style={{
                    fontFamily:
                      'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300 disabled:opacity-50"
                style={{
                  fontFamily:
                    'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                <Save className="w-5 h-5" />
                {loading ? "Creating..." : "Create Blog Post"}
              </button>
            </form>
          </div>

          {/* Preview Section */}
          {showPreview && (
            <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6">
              <h3
                className="text-black dark:text-white font-bold text-xl mb-6"
                style={{
                  fontFamily:
                    'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Preview
              </h3>

              <div className="space-y-4">
                {formData.image_url && (
                  <img
                    src={formData.image_url}
                    alt="Featured"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                )}

                <h1
                  className="text-black dark:text-white font-bold text-2xl"
                  style={{
                    fontFamily:
                      'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  {formData.title || "Blog Post Title"}
                </h1>

                {formData.excerpt && (
                  <p
                    className="text-[#7B7B7B] dark:text-[#A0A0A0] text-lg italic"
                    style={{
                      fontFamily:
                        'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                    }}
                  >
                    {formData.excerpt}
                  </p>
                )}

                <div
                  className="text-[#7B7B7B] dark:text-[#A0A0A0] leading-relaxed"
                  style={{
                    fontFamily:
                      'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  {formData.content ? (
                    previewContent
                  ) : (
                    <p className="italic">
                      Blog post content will appear here...
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
