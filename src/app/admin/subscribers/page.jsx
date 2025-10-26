'use client';

import { useState, useEffect } from 'react';
import useUser from '@/utils/useUser';
import { 
  Mail, 
  Search, 
  Download, 
  Trash2, 
  Users, 
  Calendar, 
  Filter,
  UserCheck,
  UserX,
  Plus,
  FileText,
  Eye,
  MoreVertical
} from 'lucide-react';

export default function AdminSubscribersPage() {
  const { data: user, loading: userLoading } = useUser();
  
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [selectedSubscribers, setSelectedSubscribers] = useState([]);

  // Check admin access and load subscribers
  useEffect(() => {
    const checkAdminAndLoadSubscribers = async () => {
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

        // Load subscribers
        await loadSubscribers();
      } catch (error) {
        console.error('Admin check error:', error);
        window.location.href = '/';
      }
    };

    checkAdminAndLoadSubscribers();
  }, [user, userLoading]);

  // Load subscribers
  const loadSubscribers = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/subscribers/list');
      
      if (!response.ok) {
        throw new Error('Failed to load subscribers');
      }

      const data = await response.json();
      setSubscribers(data);
    } catch (error) {
      console.error('Load subscribers error:', error);
      setError('Failed to load subscribers');
    } finally {
      setLoading(false);
    }
  };

  // Delete subscriber
  const handleDelete = async (id) => {
    try {
      const response = await fetch('/api/admin/subscribers/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });

      if (!response.ok) {
        throw new Error('Failed to delete subscriber');
      }

      setSuccess('Subscriber deleted successfully!');
      setTimeout(() => setSuccess(''), 3000);
      setDeleteConfirm(null);
      await loadSubscribers();
    } catch (error) {
      console.error('Delete subscriber error:', error);
      setError('Failed to delete subscriber');
    }
  };

  // Toggle subscriber status
  const toggleSubscriberStatus = async (id, currentStatus) => {
    try {
      const response = await fetch('/api/admin/subscribers/toggle', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, is_active: !currentStatus })
      });

      if (!response.ok) {
        throw new Error('Failed to update subscriber status');
      }

      setSuccess(`Subscriber ${!currentStatus ? 'activated' : 'deactivated'} successfully!`);
      setTimeout(() => setSuccess(''), 3000);
      await loadSubscribers();
    } catch (error) {
      console.error('Toggle subscriber status error:', error);
      setError('Failed to update subscriber status');
    }
  };

  // Export subscribers
  const handleExport = () => {
    const csvContent = [
      ['Email', 'Name', 'Status', 'Subscribed Date'].join(','),
      ...filteredSubscribers.map(sub => [
        sub.email,
        sub.name || '',
        sub.is_active ? 'Active' : 'Inactive',
        new Date(sub.subscribed_at).toLocaleDateString()
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `subscribers-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Filter subscribers
  const filteredSubscribers = subscribers.filter(subscriber => {
    const matchesSearch = subscriber.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (subscriber.name && subscriber.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'active' && subscriber.is_active) ||
                         (statusFilter === 'inactive' && !subscriber.is_active);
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
              Newsletter Subscribers
            </h1>
            <p
              className="text-[#7B7B7B] dark:text-[#A0A0A0] mt-1"
              style={{
                fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Manage your newsletter subscribers and mailing list
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] hover:bg-[#F5F5F5] dark:hover:bg-[#333333] text-black dark:text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300"
              style={{
                fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
            <button
              onClick={() => window.location.href = '/admin/subscribers/add'}
              className="flex items-center gap-2 bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300"
              style={{
                fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              <Plus className="w-5 h-5" />
              Add Subscriber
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
                <Users className="w-6 h-6 text-[#FFD700]" />
              </div>
              <div>
                <p
                  className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm"
                  style={{
                    fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  Total Subscribers
                </p>
                <p
                  className="text-black dark:text-white font-bold text-2xl"
                  style={{
                    fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  {subscribers.length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6">
            <div className="flex items-center gap-4">
              <div className="bg-green-500 bg-opacity-20 p-3 rounded-lg">
                <UserCheck className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p
                  className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm"
                  style={{
                    fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  Active
                </p>
                <p
                  className="text-black dark:text-white font-bold text-2xl"
                  style={{
                    fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  {subscribers.filter(sub => sub.is_active).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6">
            <div className="flex items-center gap-4">
              <div className="bg-red-500 bg-opacity-20 p-3 rounded-lg">
                <UserX className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <p
                  className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm"
                  style={{
                    fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  Inactive
                </p>
                <p
                  className="text-black dark:text-white font-bold text-2xl"
                  style={{
                    fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  {subscribers.filter(sub => !sub.is_active).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-500 bg-opacity-20 p-3 rounded-lg">
                <Calendar className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p
                  className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm"
                  style={{
                    fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  This Month
                </p>
                <p
                  className="text-black dark:text-white font-bold text-2xl"
                  style={{
                    fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  {subscribers.filter(sub => {
                    const subDate = new Date(sub.subscribed_at);
                    const now = new Date();
                    return subDate.getMonth() === now.getMonth() && subDate.getFullYear() === now.getFullYear();
                  }).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#7B7B7B] dark:text-[#A0A0A0]" />
              <input
                type="text"
                placeholder="Search subscribers by email or name..."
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
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Subscribers List */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] overflow-hidden">
          {filteredSubscribers.length === 0 ? (
            <div className="p-12 text-center">
              <Mail className="w-16 h-16 text-[#7B7B7B] dark:text-[#A0A0A0] mx-auto mb-4" />
              <h3
                className="text-black dark:text-white font-semibold text-xl mb-2"
                style={{
                  fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                No subscribers found
              </h3>
              <p
                className="text-[#7B7B7B] dark:text-[#A0A0A0] mb-6"
                style={{
                  fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                {searchTerm || statusFilter !== 'all' 
                  ? 'Try adjusting your search or filters'
                  : 'No newsletter subscribers yet'
                }
              </p>
              {(!searchTerm && statusFilter === 'all') && (
                <button
                  onClick={() => window.location.href = '/admin/subscribers/add'}
                  className="bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300"
                  style={{
                    fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  Add First Subscriber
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
                      Subscriber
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
                      Subscribed Date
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
                  {filteredSubscribers.map((subscriber, index) => (
                    <tr
                      key={subscriber.id}
                      className={`border-b border-[#E9EBF0] dark:border-[#333333] hover:bg-[#F9F9F9] dark:hover:bg-[#2A2A2A] transition-colors ${
                        index % 2 === 0 ? 'bg-white dark:bg-[#1E1E1E]' : 'bg-[#FAFAFA] dark:bg-[#252525]'
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#FFD700] bg-opacity-20 rounded-full flex items-center justify-center">
                            <Mail className="w-5 h-5 text-[#FFD700]" />
                          </div>
                          <div>
                            <p
                              className="text-black dark:text-white font-semibold"
                              style={{
                                fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                              }}
                            >
                              {subscriber.email}
                            </p>
                            {subscriber.name && (
                              <p
                                className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm"
                                style={{
                                  fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                                }}
                              >
                                {subscriber.name}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => toggleSubscriberStatus(subscriber.id, subscriber.is_active)}
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
                            subscriber.is_active
                              ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 hover:bg-green-200 dark:hover:bg-green-800'
                              : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 hover:bg-red-200 dark:hover:bg-red-800'
                          }`}
                          style={{
                            fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                          }}
                        >
                          {subscriber.is_active ? (
                            <>
                              <UserCheck className="w-3 h-3 mr-1" />
                              Active
                            </>
                          ) : (
                            <>
                              <UserX className="w-3 h-3 mr-1" />
                              Inactive
                            </>
                          )}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-[#7B7B7B] dark:text-[#A0A0A0]">
                          <Calendar className="w-4 h-4" />
                          <span
                            style={{
                              fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                            }}
                          >
                            {formatDate(subscriber.subscribed_at)}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => window.location.href = `mailto:${subscriber.email}`}
                            className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-all duration-300 text-[#7B7B7B] dark:text-[#A0A0A0] hover:text-[#FFD700]"
                            title="Send Email"
                          >
                            <Mail className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(subscriber.id)}
                            className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-all duration-300 text-[#7B7B7B] dark:text-[#A0A0A0] hover:text-red-500"
                            title="Delete Subscriber"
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
              Delete Subscriber
            </h3>
            <p
              className="text-[#7B7B7B] dark:text-[#A0A0A0] mb-6"
              style={{
                fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Are you sure you want to delete this subscriber? This action cannot be undone.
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