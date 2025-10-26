'use client';

import { useState, useEffect } from 'react';
import useUser from '@/utils/useUser';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye, 
  Calendar, 
  User, 
  FileText,
  Filter,
  MoreVertical,
  ExternalLink
} from 'lucide-react';

export default function AdminBlogPage() {
  const { data: user, loading: userLoading } = useUser();
  
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Check admin access and load blog posts
  useEffect(() => {
    const checkAdminAndLoadPosts = async () => {
      if (userLoading) return;
      
      if (!user) {
        window.location.href = '/account/signin';
        return;
      }

      try {
        // Check admin access
        const adminResponse = await fetch('/api/admin/check');
        if (!adminResponse.ok) {
          window.location.href = '/';
          return;
        }

        // Load blog posts
        await loadBlogPosts();
      } catch (error) {
        console.error('Admin check error:', error);
        window.location.href = '/';
      }
    };

    checkAdminAndLoadPosts();
  }, [user, userLoading]);

  // Load blog posts
  const loadBlogPosts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/blog/list');
      
      if (!response.ok) {
        throw new Error('Failed to load blog posts');
      }

      const data = await response.json();
      setBlogPosts(data);
    } catch (error) {
      console.error('Load blog posts error:', error);
      setError('Failed to load blog posts');
    } finally {
      setLoading(false);
    }
  };

  // Delete blog post
  const handleDelete = async (id) => {
    try {
      const response = await fetch('/api/admin/blog/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });

      if (!response.ok) {
        throw new Error('Failed to delete blog post');
      }

      setSuccess('Blog post deleted successfully!');
      setTimeout(() => setSuccess(''), 3000);
      setDeleteConfirm(null);
      await loadBlogPosts();
    } catch (error) {
      console.error('Delete blog post error:', error);
      setError('Failed to delete blog post');
    }
  };

  // Filter blog posts
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || post.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
          <div>
            <h1
              className="text-black dark:text-white font-bold text-2xl"
              style={{
                fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Blog Management
            </h1>
            <p
              className="text-[#7B7B7B] dark:text-[#A0A0A0] mt-1"
              style={{
                fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Manage your blog posts and content
            </p>
          </div>
          
          <button
            onClick={() => window.location.href = '/admin/blog/add'}
            className="flex items-center gap-2 bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300"
            style={{
              fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            }}
          >
            <Plus className="w-5 h-5" />
            New Blog Post
          </button>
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

        {/* Filters and Search */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#7B7B7B] dark:text-[#A0A0A0]" />
              <input
                type="text"
                placeholder="Search blog posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg pl-10 pr-4 py-3 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
                style={{
                  fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              />
            </div>

            {/* Status Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#7B7B7B] dark:text-[#A0A0A0]" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg pl-10 pr-8 py-3 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700] appearance-none"
                style={{
                  fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                <option value="all">All Status</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>
        </div>

        {/* Blog Posts List */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] overflow-hidden">
          {filteredPosts.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="w-16 h-16 text-[#7B7B7B] dark:text-[#A0A0A0] mx-auto mb-4" />
              <h3
                className="text-black dark:text-white font-semibold text-xl mb-2"
                style={{
                  fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                No blog posts found
              </h3>
              <p
                className="text-[#7B7B7B] dark:text-[#A0A0A0] mb-6"
                style={{
                  fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                {searchTerm || statusFilter !== 'all' 
                  ? 'Try adjusting your search or filters'
                  : 'Create your first blog post to get started'
                }
              </p>
              {(!searchTerm && statusFilter === 'all') && (
                <button
                  onClick={() => window.location.href = '/admin/blog/add'}
                  className="bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300"
                  style={{
                    fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  Create First Blog Post
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#F5F5F5] dark:bg-[#2A2A2A] border-b border-[#E9EBF0] dark:border-[#333333]">
                  <tr>
                    <th
                      className="text-left px-6 py-4 text-black dark:text-white font-semibold"
                      style={{
                        fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      }}
                    >
                      Title
                    </th>
                    <th
                      className="text-left px-6 py-4 text-black dark:text-white font-semibold"
                      style={{
                        fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      }}
                    >
                      Status
                    </th>
                    <th
                      className="text-left px-6 py-4 text-black dark:text-white font-semibold"
                      style={{
                        fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      }}
                    >
                      Date
                    </th>
                    <th
                      className="text-left px-6 py-4 text-black dark:text-white font-semibold"
                      style={{
                        fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      }}
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPosts.map((post, index) => (
                    <tr
                      key={post.id}
                      className={`border-b border-[#E9EBF0] dark:border-[#333333] hover:bg-[#F9F9F9] dark:hover:bg-[#2A2A2A] transition-colors ${
                        index % 2 === 0 ? 'bg-white dark:bg-[#1E1E1E]' : 'bg-[#FAFAFA] dark:bg-[#252525]'
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-start gap-4">
                          {post.image_url && (
                            <img
                              src={post.image_url}
                              alt={post.title}
                              className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                            />
                          )}
                          <div className="flex-1 min-w-0">
                            <h3
                              className="text-black dark:text-white font-semibold text-lg mb-1 truncate"
                              style={{
                                fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                              }}
                            >
                              {post.title}
                            </h3>
                            {post.excerpt && (
                              <p
                                className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm line-clamp-2"
                                style={{
                                  fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                                }}
                              >
                                {post.excerpt}
                              </p>
                            )}
                            {post.slug && (
                              <p
                                className="text-[#7B7B7B] dark:text-[#A0A0A0] text-xs mt-1"
                                style={{
                                  fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                                }}
                              >
                                /{post.slug}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                            post.status === 'published'
                              ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                              : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                          }`}
                          style={{
                            fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                          }}
                        >
                          {post.status === 'published' ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-[#7B7B7B] dark:text-[#A0A0A0]">
                          <Calendar className="w-4 h-4" />
                          <span
                            style={{
                              fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                            }}
                          >
                            {formatDate(post.created_at)}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {post.status === 'published' && post.slug && (
                            <button
                              onClick={() => window.open(`/blog/${post.slug}`, '_blank')}
                              className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-all duration-300 text-[#7B7B7B] dark:text-[#A0A0A0] hover:text-[#FFD700]"
                              title="View Post"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => window.location.href = `/admin/blog/edit/${post.id}`}
                            className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-all duration-300 text-[#7B7B7B] dark:text-[#A0A0A0] hover:text-[#FFD700]"
                            title="Edit Post"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(post.id)}
                            className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-all duration-300 text-[#7B7B7B] dark:text-[#A0A0A0] hover:text-red-500"
                            title="Delete Post"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6">
            <div className="flex items-center gap-4">
              <div className="bg-[#FFD700] bg-opacity-20 p-3 rounded-lg">
                <FileText className="w-6 h-6 text-[#FFD700]" />
              </div>
              <div>
                <p
                  className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm"
                  style={{
                    fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  Total Posts
                </p>
                <p
                  className="text-black dark:text-white font-bold text-2xl"
                  style={{
                    fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  {blogPosts.length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6">
            <div className="flex items-center gap-4">
              <div className="bg-green-500 bg-opacity-20 p-3 rounded-lg">
                <Eye className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p
                  className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm"
                  style={{
                    fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  Published
                </p>
                <p
                  className="text-black dark:text-white font-bold text-2xl"
                  style={{
                    fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  {blogPosts.filter(post => post.status === 'published').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-500 bg-opacity-20 p-3 rounded-lg">
                <Edit className="w-6 h-6 text-yellow-500" />
              </div>
              <div>
                <p
                  className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm"
                  style={{
                    fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  Drafts
                </p>
                <p
                  className="text-black dark:text-white font-bold text-2xl"
                  style={{
                    fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  {blogPosts.filter(post => post.status === 'draft').length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6 max-w-md w-full">
            <h3
              className="text-black dark:text-white font-bold text-xl mb-4"
              style={{
                fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Delete Blog Post
            </h3>
            <p
              className="text-[#7B7B7B] dark:text-[#A0A0A0] mb-6"
              style={{
                fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Are you sure you want to delete this blog post? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 bg-gray-100 dark:bg-[#2A2A2A] hover:bg-gray-200 dark:hover:bg-[#333333] text-black dark:text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300"
                style={{
                  fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300"
                style={{
                  fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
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