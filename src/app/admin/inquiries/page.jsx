'use client';

import { useState, useEffect } from 'react';
import useUser from '@/utils/useUser';
import { 
  MessageSquare, 
  Search, 
  Filter, 
  Phone, 
  Mail, 
  Calendar, 
  User, 
  Package, 
  AlertCircle,
  CheckCircle,
  Clock,
  Eye,
  Edit,
  Trash2,
  Plus,
  Tag,
  Star,
  MessageCircle,
  ExternalLink
} from 'lucide-react';

export default function AdminInquiriesPage() {
  const { data: user, loading: userLoading } = useUser();
  
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  // Check admin access and load inquiries
  useEffect(() => {
    const checkAdminAndLoadInquiries = async () => {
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
        await loadInquiries();
      } catch (error) {
        console.error('Admin check error:', error);
        window.location.href = '/';
      }
    };

    checkAdminAndLoadInquiries();
  }, [user, userLoading]);

  // Load inquiries
  const loadInquiries = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/inquiries/list');
      
      if (!response.ok) {
        throw new Error('Failed to load inquiries');
      }

      const data = await response.json();
      setInquiries(data);
    } catch (error) {
      console.error('Load inquiries error:', error);
      setError('Failed to load inquiries');
    } finally {
      setLoading(false);
    }
  };

  // Update inquiry status
  const updateInquiryStatus = async (id, newStatus) => {
    try {
      const response = await fetch('/api/admin/inquiries/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus })
      });

      if (!response.ok) {
        throw new Error('Failed to update inquiry status');
      }

      setSuccess(`Inquiry marked as ${newStatus}`);
      setTimeout(() => setSuccess(''), 3000);
      await loadInquiries();
    } catch (error) {
      console.error('Update inquiry status error:', error);
      setError('Failed to update inquiry status');
    }
  };

  // Update inquiry priority
  const updateInquiryPriority = async (id, newPriority) => {
    try {
      const response = await fetch('/api/admin/inquiries/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, priority: newPriority })
      });

      if (!response.ok) {
        throw new Error('Failed to update inquiry priority');
      }

      await loadInquiries();
    } catch (error) {
      console.error('Update inquiry priority error:', error);
      setError('Failed to update inquiry priority');
    }
  };

  // Delete inquiry
  const deleteInquiry = async (id) => {
    try {
      const response = await fetch('/api/admin/inquiries/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });

      if (!response.ok) {
        throw new Error('Failed to delete inquiry');
      }

      setSuccess('Inquiry deleted successfully!');
      setTimeout(() => setSuccess(''), 3000);
      setDeleteConfirm(null);
      await loadInquiries();
    } catch (error) {
      console.error('Delete inquiry error:', error);
      setError('Failed to delete inquiry');
    }
  };

  // Filter inquiries
  const filteredInquiries = inquiries.filter(inquiry => {
    const matchesSearch = inquiry.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inquiry.customer_email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inquiry.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inquiry.message?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || inquiry.status === statusFilter;
    const matchesType = typeFilter === 'all' || inquiry.inquiry_type === typeFilter;
    const matchesPriority = priorityFilter === 'all' || inquiry.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesType && matchesPriority;
  });

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200';
      case 'in-progress':
        return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
      case 'completed':
        return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
      case 'cancelled':
        return 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200';
      default:
        return 'bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200';
    }
  };

  // Get priority color
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-500';
      case 'medium':
        return 'text-yellow-500';
      case 'low':
        return 'text-green-500';
      default:
        return 'text-gray-500';
    }
  };

  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case 'new':
        return <AlertCircle className="w-4 h-4" />;
      case 'in-progress':
        return <Clock className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <MessageSquare className="w-4 h-4" />;
    }
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (userLoading || loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#121212] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FFD700] mx-auto mb-4"></div>
          <p className="text-[#7B7B7B] dark:text-[#A0A0A0]">Loading inquiries...</p>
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
              Customer Inquiries
            </h1>
            <p
              className="text-[#7B7B7B] dark:text-[#A0A0A0] mt-1"
              style={{
                fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Manage customer inquiries and track conversations
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => window.location.href = '/contact'}
              className="flex items-center gap-2 bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] hover:bg-[#F5F5F5] dark:hover:bg-[#333333] text-black dark:text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300"
              style={{
                fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              <ExternalLink className="w-4 h-4" />
              View Contact Form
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
              <div className="bg-blue-500 bg-opacity-20 p-3 rounded-lg">
                <AlertCircle className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <p className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm">New Inquiries</p>
                <p className="text-black dark:text-white font-bold text-2xl">
                  {inquiries.filter(inq => inq.status === 'new').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-500 bg-opacity-20 p-3 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-500" />
              </div>
              <div>
                <p className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm">In Progress</p>
                <p className="text-black dark:text-white font-bold text-2xl">
                  {inquiries.filter(inq => inq.status === 'in-progress').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6">
            <div className="flex items-center gap-4">
              <div className="bg-green-500 bg-opacity-20 p-3 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm">Completed</p>
                <p className="text-black dark:text-white font-bold text-2xl">
                  {inquiries.filter(inq => inq.status === 'completed').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6">
            <div className="flex items-center gap-4">
              <div className="bg-red-500 bg-opacity-20 p-3 rounded-lg">
                <Star className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <p className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm">High Priority</p>
                <p className="text-black dark:text-white font-bold text-2xl">
                  {inquiries.filter(inq => inq.priority === 'high').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#7B7B7B] dark:text-[#A0A0A0]" />
              <input
                type="text"
                placeholder="Search inquiries by customer name, email, or subject..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg pl-10 pr-4 py-3 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
            >
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
            >
              <option value="all">All Types</option>
              <option value="general">General</option>
              <option value="product">Product Inquiry</option>
              <option value="order">Order</option>
              <option value="complaint">Complaint</option>
              <option value="feedback">Feedback</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded-lg px-4 py-3 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
            >
              <option value="all">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        {/* Inquiries List */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] overflow-hidden">
          {filteredInquiries.length === 0 ? (
            <div className="p-12 text-center">
              <MessageSquare className="w-16 h-16 text-[#7B7B7B] dark:text-[#A0A0A0] mx-auto mb-4" />
              <h3 className="text-black dark:text-white font-semibold text-xl mb-2">No inquiries found</h3>
              <p className="text-[#7B7B7B] dark:text-[#A0A0A0] mb-6">
                {searchTerm || statusFilter !== 'all' || typeFilter !== 'all' || priorityFilter !== 'all'
                  ? 'Try adjusting your search or filters'
                  : 'No customer inquiries yet'
                }
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#F5F5F5] dark:bg-[#2A2A2A] border-b border-[#E9EBF0] dark:border-[#333333]">
                  <tr>
                    <th className="text-left px-6 py-4 text-black dark:text-white font-semibold">Customer</th>
                    <th className="text-left px-6 py-4 text-black dark:text-white font-semibold">Subject</th>
                    <th className="text-left px-6 py-4 text-black dark:text-white font-semibold">Type</th>
                    <th className="text-left px-6 py-4 text-black dark:text-white font-semibold">Priority</th>
                    <th className="text-left px-6 py-4 text-black dark:text-white font-semibold">Status</th>
                    <th className="text-left px-6 py-4 text-black dark:text-white font-semibold">Date</th>
                    <th className="text-left px-6 py-4 text-black dark:text-white font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInquiries.map((inquiry, index) => (
                    <tr
                      key={inquiry.id}
                      className={`border-b border-[#E9EBF0] dark:border-[#333333] hover:bg-[#F9F9F9] dark:hover:bg-[#2A2A2A] transition-colors ${
                        index % 2 === 0 ? 'bg-white dark:bg-[#1E1E1E]' : 'bg-[#FAFAFA] dark:bg-[#252525]'
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#FFD700] bg-opacity-20 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-[#FFD700]" />
                          </div>
                          <div>
                            <p className="text-black dark:text-white font-semibold">{inquiry.customer_name}</p>
                            <p className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm">{inquiry.customer_email}</p>
                            {inquiry.customer_phone && (
                              <p className="text-[#7B7B7B] dark:text-[#A0A0A0] text-xs">{inquiry.customer_phone}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-black dark:text-white font-medium line-clamp-2">
                          {inquiry.subject || 'No subject'}
                        </p>
                        <p className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm line-clamp-1">
                          {inquiry.message?.substring(0, 60)}...
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-[#F5F5F5] dark:bg-[#2A2A2A] px-2 py-1 rounded text-sm capitalize">
                          {inquiry.inquiry_type}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          <Star className={`w-4 h-4 ${getPriorityColor(inquiry.priority)}`} />
                          <span className={`text-sm capitalize ${getPriorityColor(inquiry.priority)}`}>
                            {inquiry.priority}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => {
                            const nextStatus = 
                              inquiry.status === 'new' ? 'in-progress' :
                              inquiry.status === 'in-progress' ? 'completed' :
                              'new';
                            updateInquiryStatus(inquiry.id, nextStatus);
                          }}
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${getStatusColor(inquiry.status)} hover:opacity-80`}
                        >
                          {getStatusIcon(inquiry.status)}
                          <span className="capitalize">{inquiry.status.replace('-', ' ')}</span>
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-[#7B7B7B] dark:text-[#A0A0A0]">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">{formatDate(inquiry.created_at)}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setSelectedInquiry(inquiry);
                              setShowDetailsModal(true);
                            }}
                            className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-all duration-300 text-[#7B7B7B] dark:text-[#A0A0A0] hover:text-[#FFD700]"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => window.open(`mailto:${inquiry.customer_email}?subject=Re: ${inquiry.subject}&body=Hi ${inquiry.customer_name},%0D%0A%0D%0A`)}
                            className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-all duration-300 text-[#7B7B7B] dark:text-[#A0A0A0] hover:text-blue-500"
                            title="Send Email"
                          >
                            <Mail className="w-4 h-4" />
                          </button>
                          {inquiry.customer_phone && (
                            <button
                              onClick={() => window.open(`tel:${inquiry.customer_phone}`)}
                              className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-all duration-300 text-[#7B7B7B] dark:text-[#A0A0A0] hover:text-green-500"
                              title="Call Customer"
                            >
                              <Phone className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => setDeleteConfirm(inquiry.id)}
                            className="p-2 hover:bg-[#F5F5F5] dark:hover:bg-[#2A2A2A] rounded-lg transition-all duration-300 text-[#7B7B7B] dark:text-[#A0A0A0] hover:text-red-500"
                            title="Delete Inquiry"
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

      {/* Details Modal */}
      {showDetailsModal && selectedInquiry && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-black dark:text-white font-bold text-xl">Inquiry Details</h3>
              <div className="flex items-center gap-2">
                <select
                  value={selectedInquiry.priority}
                  onChange={(e) => {
                    updateInquiryPriority(selectedInquiry.id, e.target.value);
                    setSelectedInquiry({...selectedInquiry, priority: e.target.value});
                  }}
                  className="bg-white dark:bg-[#2A2A2A] border border-[#E9EBF0] dark:border-[#333333] rounded px-2 py-1 text-sm"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>
            
            <div className="space-y-6">
              {/* Customer Info */}
              <div className="bg-[#F9F9F9] dark:bg-[#2A2A2A] rounded-lg p-4">
                <h4 className="font-semibold text-black dark:text-white mb-3">Customer Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-[#7B7B7B] dark:text-[#A0A0A0]">Name</label>
                    <p className="text-black dark:text-white font-medium">{selectedInquiry.customer_name}</p>
                  </div>
                  <div>
                    <label className="text-sm text-[#7B7B7B] dark:text-[#A0A0A0]">Email</label>
                    <p className="text-black dark:text-white font-medium">{selectedInquiry.customer_email}</p>
                  </div>
                  {selectedInquiry.customer_phone && (
                    <div>
                      <label className="text-sm text-[#7B7B7B] dark:text-[#A0A0A0]">Phone</label>
                      <p className="text-black dark:text-white font-medium">{selectedInquiry.customer_phone}</p>
                    </div>
                  )}
                  <div>
                    <label className="text-sm text-[#7B7B7B] dark:text-[#A0A0A0]">Date</label>
                    <p className="text-black dark:text-white font-medium">{formatDate(selectedInquiry.created_at)}</p>
                  </div>
                </div>
              </div>

              {/* Inquiry Details */}
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedInquiry.status)}`}>
                    {getStatusIcon(selectedInquiry.status)}
                    <span className="capitalize">{selectedInquiry.status.replace('-', ' ')}</span>
                  </div>
                  <span className="bg-[#F5F5F5] dark:bg-[#2A2A2A] px-3 py-1 rounded-full text-sm capitalize">
                    {selectedInquiry.inquiry_type}
                  </span>
                </div>
                
                {selectedInquiry.subject && (
                  <div className="mb-4">
                    <label className="text-sm font-medium text-[#7B7B7B] dark:text-[#A0A0A0]">Subject</label>
                    <p className="text-black dark:text-white font-medium mt-1">{selectedInquiry.subject}</p>
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium text-[#7B7B7B] dark:text-[#A0A0A0]">Message</label>
                  <div className="mt-1 p-4 bg-[#F9F9F9] dark:bg-[#2A2A2A] rounded-lg">
                    <p className="text-black dark:text-white whitespace-pre-wrap">{selectedInquiry.message}</p>
                  </div>
                </div>

                {selectedInquiry.product_name && (
                  <div className="mt-4">
                    <label className="text-sm font-medium text-[#7B7B7B] dark:text-[#A0A0A0]">Related Product</label>
                    <p className="text-black dark:text-white font-medium mt-1">{selectedInquiry.product_name}</p>
                  </div>
                )}

                {selectedInquiry.notes && (
                  <div className="mt-4">
                    <label className="text-sm font-medium text-[#7B7B7B] dark:text-[#A0A0A0]">Notes</label>
                    <div className="mt-1 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <p className="text-black dark:text-white whitespace-pre-wrap">{selectedInquiry.notes}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowDetailsModal(false)}
                className="flex-1 bg-gray-100 dark:bg-[#2A2A2A] hover:bg-gray-200 dark:hover:bg-[#333333] text-black dark:text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300"
              >
                Close
              </button>
              <button
                onClick={() => window.open(`mailto:${selectedInquiry.customer_email}?subject=Re: ${selectedInquiry.subject}&body=Hi ${selectedInquiry.customer_name},%0D%0A%0D%0A`)}
                className="flex-1 bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-4 py-2 rounded-lg transition-all duration-300"
              >
                Reply via Email
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] p-6 max-w-md w-full">
            <h3 className="text-black dark:text-white font-bold text-xl mb-4">Delete Inquiry</h3>
            <p className="text-[#7B7B7B] dark:text-[#A0A0A0] mb-6">
              Are you sure you want to delete this inquiry? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 bg-gray-100 dark:bg-[#2A2A2A] hover:bg-gray-200 dark:hover:bg-[#333333] text-black dark:text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300"
              >
                Cancel
              </button>
              <button
                onClick={() => deleteInquiry(deleteConfirm)}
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