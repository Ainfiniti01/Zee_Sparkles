import { useState, useEffect } from "react";
import useUser from "@/utils/useUser";
import { 
  BarChart3, 
  Plus, 
  Edit, 
  Trash2, 
  Search,
  ArrowLeft,
  Image as ImageIcon
} from "lucide-react";

export default function CategoriesManagement() {
  const { data: user, loading } = useUser();
  const [categories, setCategories] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image_url: ''
  });
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      checkAdminStatus();
      fetchCategories();
    }
  }, [user]);

  const checkAdminStatus = async () => {
    try {
      const response = await fetch('/api/admin/check', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      if (response.ok) {
        const data = await response.json();
        setIsAdmin(data.isAdmin);
      }
    } catch (error) {
      console.error('Error checking admin status:', error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/admin/categories/list', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      if (response.ok) {
        const data = await response.json();
        setCategories(data);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoadingData(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setError(null);

    try {
      const url = editingCategory ? '/api/admin/categories/update' : '/api/admin/categories/create';
      const method = editingCategory ? 'PUT' : 'POST';
      const payload = editingCategory ? { ...formData, id: editingCategory.id } : formData;

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        await fetchCategories();
        setFormData({ name: '', description: '', image_url: '' });
        setShowAddForm(false);
        setEditingCategory(null);
      } else {
        const errorData = await response.json();
        setError(errorData.error || 'Failed to save category');
      }
    } catch (error) {
      console.error('Error saving category:', error);
      setError('Error saving category');
    } finally {
      setFormLoading(false);
    }
  };

  const deleteCategory = async (categoryId) => {
    if (!confirm('Are you sure you want to delete this category?')) return;

    try {
      const response = await fetch('/api/admin/categories/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: categoryId })
      });

      if (response.ok) {
        setCategories(categories.filter(c => c.id !== categoryId));
      } else {
        const errorData = await response.json();
        alert(errorData.error || 'Failed to delete category');
      }
    } catch (error) {
      console.error('Error deleting category:', error);
      alert('Error deleting category');
    }
  };

  const startEdit = (category) => {
    setEditingCategory(category);
    setFormData({
      name: category.name,
      description: category.description || '',
      image_url: category.image_url || ''
    });
    setShowAddForm(true);
    setError(null);
  };

  const cancelForm = () => {
    setShowAddForm(false);
    setEditingCategory(null);
    setFormData({ name: '', description: '', image_url: '' });
    setError(null);
  };

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading || !user || !isAdmin) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#121212] flex items-center justify-center">
        <div className="text-center">
          {loading ? (
            <p className="text-[#7B7B7B] dark:text-[#A0A0A0]">Loading...</p>
          ) : !user ? (
            <>
              <h1 className="text-2xl font-bold text-black dark:text-white mb-4">Access Denied</h1>
              <a href="/account/signin" className="bg-[#FFD700] text-black px-6 py-3 rounded-xl">
                Sign In
              </a>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-black dark:text-white mb-4">Admin Access Required</h1>
              <a href="/" className="bg-[#FFD700] text-black px-6 py-3 rounded-xl">
                Back to Store
              </a>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212]">
      {/* Header */}
      <div className="bg-white dark:bg-[#1E1E1E] border-b border-[#E9E9E9] dark:border-[#333333] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a
              href="/admin"
              className="flex items-center gap-2 text-[#7B7B7B] dark:text-[#A0A0A0] hover:text-[#FFD700] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Dashboard
            </a>
            <div className="w-px h-6 bg-[#E9E9E9] dark:bg-[#333333]"></div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <h1 
                className="text-xl font-bold text-black dark:text-white"
                style={{
                  fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Category Management
              </h1>
            </div>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-4 py-2 rounded-lg text-sm transition-all duration-300 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Category
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Add/Edit Form */}
        {showAddForm && (
          <div className="bg-white dark:bg-[#1E1E1E] border border-[#F1F1F4] dark:border-[#333333] rounded-2xl p-6 mb-6">
            <h2 
              className="text-xl font-bold text-black dark:text-white mb-4"
              style={{
                fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              {editingCategory ? 'Edit Category' : 'Add New Category'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-[#E9E9E9] dark:border-[#333333] rounded-xl bg-white dark:bg-[#2A2A2A] text-black dark:text-white placeholder-[#7B7B7B] focus:outline-none focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/20"
                  placeholder="Enter category name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 border border-[#E9E9E9] dark:border-[#333333] rounded-xl bg-white dark:bg-[#2A2A2A] text-black dark:text-white placeholder-[#7B7B7B] focus:outline-none focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/20"
                  placeholder="Enter category description"
                  rows="3"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Image URL
                </label>
                <input
                  type="url"
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  className="w-full px-4 py-3 border border-[#E9E9E9] dark:border-[#333333] rounded-xl bg-white dark:bg-[#2A2A2A] text-black dark:text-white placeholder-[#7B7B7B] focus:outline-none focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/20"
                  placeholder="Enter image URL"
                />
              </div>

              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-3 text-sm text-red-600 dark:text-red-400">
                  {error}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={formLoading}
                  className="bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-6 py-3 rounded-xl transition-all duration-300 disabled:opacity-50"
                >
                  {formLoading ? 'Saving...' : (editingCategory ? 'Update Category' : 'Add Category')}
                </button>
                <button
                  type="button"
                  onClick={cancelForm}
                  className="bg-gray-100 hover:bg-gray-200 dark:bg-[#2A2A2A] dark:hover:bg-[#404040] text-gray-700 dark:text-gray-300 font-medium px-6 py-3 rounded-xl transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7B7B7B] dark:text-[#A0A0A0] w-5 h-5" />
            <input
              type="text"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-[#E9E9E9] dark:border-[#333333] rounded-xl bg-white dark:bg-[#2A2A2A] text-black dark:text-white placeholder-[#7B7B7B] focus:outline-none focus:border-[#FFD700] focus:ring-2 focus:ring-[#FFD700]/20"
            />
          </div>
        </div>

        {/* Categories Grid */}
        {loadingData ? (
          <div className="text-center py-12">
            <p className="text-[#7B7B7B] dark:text-[#A0A0A0]">Loading categories...</p>
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="text-center py-12">
            <BarChart3 className="w-16 h-16 text-[#7B7B7B] dark:text-[#A0A0A0] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-black dark:text-white mb-2">No Categories Found</h3>
            <p className="text-[#7B7B7B] dark:text-[#A0A0A0] mb-6">
              {searchTerm ? 'Try adjusting your search' : 'Get started by adding your first category'}
            </p>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-6 py-3 rounded-xl transition-all duration-300"
            >
              Add First Category
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCategories.map((category) => (
              <div
                key={category.id}
                className="bg-white dark:bg-[#1E1E1E] border border-[#F1F1F4] dark:border-[#333333] rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                {/* Category Image */}
                <div className="aspect-video bg-[#F8F8F8] dark:bg-[#2A2A2A] relative overflow-hidden">
                  {category.image_url ? (
                    <img
                      src={category.image_url}
                      alt={category.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ImageIcon className="w-12 h-12 text-[#7B7B7B] dark:text-[#A0A0A0]" />
                    </div>
                  )}
                </div>

                {/* Category Details */}
                <div className="p-6">
                  <h3 
                    className="font-semibold text-black dark:text-white mb-2"
                    style={{
                      fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                    }}
                  >
                    {category.name}
                  </h3>
                  
                  {category.description && (
                    <p className="text-sm text-[#7B7B7B] dark:text-[#A0A0A0] mb-4 line-clamp-2">
                      {category.description}
                    </p>
                  )}

                  <div className="text-xs text-[#7B7B7B] dark:text-[#A0A0A0] mb-4">
                    Created: {new Date(category.created_at).toLocaleDateString()}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => startEdit(category)}
                      className="flex-1 bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-4 py-2 rounded-lg text-sm transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <Edit className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => deleteCategory(category.id)}
                      className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-all duration-300 flex items-center justify-center"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}