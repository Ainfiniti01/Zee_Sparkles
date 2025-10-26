'use client';

import { useState, useEffect } from 'react';
import useUser from '@/utils/useUser';
import useUpload from '@/utils/useUpload';
import { 
  Image as ImageIcon, 
  Upload, 
  Search, 
  Filter, 
  Grid, 
  List, 
  Star, 
  Eye, 
  Edit, 
  Trash2, 
  Plus,
  Download,
  Tag,
  Calendar,
  User,
  Settings,
  Move
} from 'lucide-react';

export default function AdminGalleryPage() {
  const { data: user, loading: userLoading } = useUser();
  const [upload, { loading: uploading }] = useUpload();
  
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  
  // Upload form state
  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    category: 'general',
    alt_text: '',
    is_featured: false
  });

  // Check admin access and load images
  useEffect(() => {
    const checkAdminAndLoadImages = async () => {
      if (userLoading) return;
      
      if (!user) {
        window.location.href = '/account/signin';
        return;
      }

      try {
        const adminResponse = await fetch('/api/admin/check');
        if (!adminResponse.ok) {
          window.location.href = '/';
          return;
        }
        await loadImages();
      } catch (error) {
        console.error('Admin check error:', error);
        window.location.href = '/';
      }
    };

    checkAdminAndLoadImages();
  }, [user, userLoading]);

  // Load images
  const loadImages = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/gallery/list');
      
      if (!response.ok) {
        throw new Error('Failed to load images');
      }

      const data = await response.json();
      setImages(data);
    } catch (error) {
      console.error('Load images error:', error);
      setError('Failed to load images');
    } finally {
      setLoading(false);
    }
  };

  // Handle image upload
  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      setError('');
      
      const { url, error: uploadError } = await upload({ file });
      if (uploadError) {
        throw new Error(uploadError);
      }

      // Save image metadata to database
      const response = await fetch('/api/admin/gallery/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...uploadForm,
          image_url: url,
          alt_text: uploadForm.alt_text || uploadForm.title
        })
      });

      if (!response.ok) {
        throw new Error('Failed to save image');
      }

      setSuccess('Image uploaded successfully!');
      setTimeout(() => setSuccess(''), 3000);
      setShowUploadModal(false);
      setUploadForm({
        title: '',
        description: '',
        category: 'general',
        alt_text: '',
        is_featured: false
      });
      await loadImages();
    } catch (error) {
      console.error('Upload error:', error);
      setError(`Upload failed: ${error.message}`);
    }
  };

  // Update image
  const updateImage = async () => {
    try {
      const response = await fetch('/api/admin/gallery/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selectedImage.id,
          ...uploadForm
        })
      });

      if (!response.ok) {
        throw new Error('Failed to update image');
      }

      setSuccess('Image updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
      setShowEditModal(false);
      setSelectedImage(null);
      await loadImages();
    } catch (error) {
      console.error('Update error:', error);
      setError('Failed to update image');
    }
  };

  // Delete image
  const deleteImage = async (id) => {
    try {
      const response = await fetch('/api/admin/gallery/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });

      if (!response.ok) {
        throw new Error('Failed to delete image');
      }

      setSuccess('Image deleted successfully!');
      setTimeout(() => setSuccess(''), 3000);
      setDeleteConfirm(null);
      await loadImages();
    } catch (error) {
      console.error('Delete error:', error);
      setError('Failed to delete image');
    }
  };

  // Toggle featured status
  const toggleFeatured = async (id, currentStatus) => {
    try {
      const response = await fetch('/api/admin/gallery/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id,
          is_featured: !currentStatus
        })
      });

      if (!response.ok) {
        throw new Error('Failed to update featured status');
      }

      await loadImages();
    } catch (error) {
      console.error('Toggle featured error:', error);
      setError('Failed to update featured status');
    }
  };

  // Filter images
  const filteredImages = images.filter(image => {
    const matchesSearch = image.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         image.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || image.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || image.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Get categories
  const categories = [...new Set(images.map(img => img.category))];

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (userLoading || loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#121212] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FFD700] mx-auto mb-4"></div>
          <p className="text-[#7B7B7B] dark:text-[#A0A0A0]">Loading gallery...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212]">
      {/* Header */}
      <header className="bg-white dark:bg-[#1E1E1E] border-b border-[#E9EBF0] dark:border-[#333333] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1
              className="text-black dark:text-white font-bold text-2xl"
              style={{
                fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Gallery Manager
            </h1>
            <p
              className="text-[#7B7B7B] dark:text-[#A0A0A0] mt-1"
              style={{
                fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Upload and manage your fashion gallery images
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-all ${
                  viewMode === 'grid'
                    ? 'bg-[#FFD700] text-black'
                    : 'text-[#7B7B7B] dark:text-[#A0A0A0] hover:bg-[#F5F5F5] dark:hover:bg-[#333333]'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded transition-all ${
                  viewMode === 'list'
                    ? 'bg-[#FFD700] text-black'
                    : 'text-[#7B7B7B] dark:text-[#A0A0A0] hover:bg-[#F5F5F5] dark:hover:bg-[#333333]'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
            
            <button
              onClick={() => setShowUploadModal(true)}
              className="flex items-center gap-2 bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300"
              style={{
                fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              <Upload className="w-5 h-5" />
              Upload Images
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

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6">
            <div className="flex items-center gap-4">
              <div className="bg-[#FFD700] bg-opacity-20 p-3 rounded-lg">
                <ImageIcon className="w-6 h-6 text-[#FFD700]" />
              </div>
              <div>
                <p className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm">Total Images</p>
                <p className="text-black dark:text-white font-bold text-2xl">{images.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-500 bg-opacity-20 p-3 rounded-lg">
                <Star className="w-6 h-6 text-yellow-500" />
              </div>
              <div>
                <p className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm">Featured</p>
                <p className="text-black dark:text-white font-bold text-2xl">
                  {images.filter(img => img.is_featured).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-500 bg-opacity-20 p-3 rounded-lg">
                <Tag className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm">Categories</p>
                <p className="text-black dark:text-white font-bold text-2xl">{categories.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6">
            <div className="flex items-center gap-4">
              <div className="bg-green-500 bg-opacity-20 p-3 rounded-lg">
                <Eye className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm">Active</p>
                <p className="text-black dark:text-white font-bold text-2xl">
                  {images.filter(img => img.status === 'active').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#7B7B7B] dark:text-[#A0A0A0]" />
              <input
                type="text"
                placeholder="Search images by title or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg pl-10 pr-4 py-3 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Images Display */}
        {filteredImages.length === 0 ? (
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-12 text-center">
            <ImageIcon className="w-16 h-16 text-[#7B7B7B] dark:text-[#A0A0A0] mx-auto mb-4" />
            <h3 className="text-black dark:text-white font-semibold text-xl mb-2">No images found</h3>
            <p className="text-[#7B7B7B] dark:text-[#A0A0A0] mb-6">
              {searchTerm || categoryFilter !== 'all' || statusFilter !== 'all'
                ? 'Try adjusting your search or filters'
                : 'Upload your first gallery image to get started'
              }
            </p>
            {(!searchTerm && categoryFilter === 'all' && statusFilter === 'all') && (
              <button
                onClick={() => setShowUploadModal(true)}
                className="bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300"
              >
                Upload First Image
              </button>
            )}
          </div>
        ) : (
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
            : 'space-y-4'
          }>
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className={`bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] overflow-hidden hover:shadow-lg transition-all duration-300 ${
                  viewMode === 'list' ? 'flex gap-4 p-4' : ''
                }`}
              >
                {/* Image */}
                <div className={viewMode === 'list' ? 'w-24 h-24 flex-shrink-0' : 'aspect-square'}>
                  <img
                    src={image.image_url}
                    alt={image.alt_text || image.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className={viewMode === 'list' ? 'flex-1' : 'p-4'}>
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-black dark:text-white text-sm line-clamp-1">
                      {image.title || 'Untitled'}
                    </h3>
                    <button
                      onClick={() => toggleFeatured(image.id, image.is_featured)}
                      className={`p-1 rounded transition-colors ${
                        image.is_featured
                          ? 'text-yellow-500 hover:text-yellow-600'
                          : 'text-[#7B7B7B] dark:text-[#A0A0A0] hover:text-yellow-500'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${image.is_featured ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {image.description && (
                    <p className="text-[#7B7B7B] dark:text-[#A0A0A0] text-xs mb-2 line-clamp-2">
                      {image.description}
                    </p>
                  )}

                  <div className="flex items-center justify-between text-xs text-[#7B7B7B] dark:text-[#A0A0A0] mb-3">
                    <span className="bg-[#F5F5F5] dark:bg-[#2A2A2A] px-2 py-1 rounded">
                      {image.category}
                    </span>
                    <span>{formatDate(image.created_at)}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                      image.status === 'active'
                        ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                        : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                    }`}>
                      {image.status}
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          setSelectedImage(image);
                          setUploadForm({
                            title: image.title || '',
                            description: image.description || '',
                            category: image.category || 'general',
                            alt_text: image.alt_text || '',
                            is_featured: image.is_featured || false
                          });
                          setShowEditModal(true);
                        }}
                        className="p-1 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded transition-colors text-[#7B7B7B] dark:text-[#A0A0A0] hover:text-[#FFD700]"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(image.id)}
                        className="p-1 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded transition-colors text-[#7B7B7B] dark:text-[#A0A0A0] hover:text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-black dark:text-white font-bold text-xl mb-4">Upload New Image</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-black dark:text-white mb-2">
                  Select Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="w-full bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-3 py-2 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black dark:text-white mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={uploadForm.title}
                  onChange={(e) => setUploadForm({...uploadForm, title: e.target.value})}
                  className="w-full bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-3 py-2 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                  placeholder="Enter image title..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black dark:text-white mb-2">
                  Description
                </label>
                <textarea
                  value={uploadForm.description}
                  onChange={(e) => setUploadForm({...uploadForm, description: e.target.value})}
                  rows="3"
                  className="w-full bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-3 py-2 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                  placeholder="Describe this image..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black dark:text-white mb-2">
                  Category
                </label>
                <select
                  value={uploadForm.category}
                  onChange={(e) => setUploadForm({...uploadForm, category: e.target.value})}
                  className="w-full bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-3 py-2 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                >
                  <option value="general">General</option>
                  <option value="lookbook">Lookbook</option>
                  <option value="products">Products</option>
                  <option value="behind-scenes">Behind the Scenes</option>
                  <option value="events">Events</option>
                  <option value="seasonal">Seasonal</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-black dark:text-white mb-2">
                  Alt Text (for accessibility)
                </label>
                <input
                  type="text"
                  value={uploadForm.alt_text}
                  onChange={(e) => setUploadForm({...uploadForm, alt_text: e.target.value})}
                  className="w-full bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-3 py-2 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                  placeholder="Describe image for screen readers..."
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="featured"
                  checked={uploadForm.is_featured}
                  onChange={(e) => setUploadForm({...uploadForm, is_featured: e.target.checked})}
                  className="w-4 h-4 text-[#FFD700] bg-white dark:bg-[#2A2A2A] border-[#E9EBF0] dark:border-[#333333] rounded focus:ring-[#FFD700]"
                />
                <label htmlFor="featured" className="text-sm text-black dark:text-white">
                  Mark as featured image
                </label>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowUploadModal(false)}
                disabled={uploading}
                className="flex-1 bg-gray-100 dark:bg-[#2A2A2A] hover:bg-gray-200 dark:hover:bg-[#333333] text-black dark:text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-black dark:text-white font-bold text-xl mb-4">Edit Image</h3>
            
            {/* Preview */}
            <div className="mb-4">
              <img
                src={selectedImage.image_url}
                alt={selectedImage.alt_text}
                className="w-full h-32 object-cover rounded-lg"
              />
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-black dark:text-white mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={uploadForm.title}
                  onChange={(e) => setUploadForm({...uploadForm, title: e.target.value})}
                  className="w-full bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-3 py-2 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black dark:text-white mb-2">
                  Description
                </label>
                <textarea
                  value={uploadForm.description}
                  onChange={(e) => setUploadForm({...uploadForm, description: e.target.value})}
                  rows="3"
                  className="w-full bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-3 py-2 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black dark:text-white mb-2">
                  Category
                </label>
                <select
                  value={uploadForm.category}
                  onChange={(e) => setUploadForm({...uploadForm, category: e.target.value})}
                  className="w-full bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-3 py-2 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                >
                  <option value="general">General</option>
                  <option value="lookbook">Lookbook</option>
                  <option value="products">Products</option>
                  <option value="behind-scenes">Behind the Scenes</option>
                  <option value="events">Events</option>
                  <option value="seasonal">Seasonal</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="edit-featured"
                  checked={uploadForm.is_featured}
                  onChange={(e) => setUploadForm({...uploadForm, is_featured: e.target.checked})}
                  className="w-4 h-4 text-[#FFD700] bg-white dark:bg-[#2A2A2A] border-[#E9EBF0] dark:border-[#333333] rounded focus:ring-[#FFD700]"
                />
                <label htmlFor="edit-featured" className="text-sm text-black dark:text-white">
                  Mark as featured image
                </label>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 bg-gray-100 dark:bg-[#2A2A2A] hover:bg-gray-200 dark:hover:bg-[#333333] text-black dark:text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300"
              >
                Cancel
              </button>
              <button
                onClick={updateImage}
                className="flex-1 bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-4 py-2 rounded-lg transition-all duration-300"
              >
                Update Image
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6 max-w-md w-full">
            <h3 className="text-black dark:text-white font-bold text-xl mb-4">Delete Image</h3>
            <p className="text-[#7B7B7B] dark:text-[#A0A0A0] mb-6">
              Are you sure you want to delete this image? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 bg-gray-100 dark:bg-[#2A2A2A] hover:bg-gray-200 dark:hover:bg-[#333333] text-black dark:text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300"
              >
                Cancel
              </button>
              <button
                onClick={() => deleteImage(deleteConfirm)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}