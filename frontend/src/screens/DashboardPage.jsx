import React, { useState, useEffect } from 'react';
import { ArrowRightOnRectangleIcon, PlusIcon, PencilSquareIcon, TrashIcon, XMarkIcon } from '@heroicons/react/24/outline';

const DashboardPage = ({ user, onLogout, manifest }) => {
  const [varieties, setVarieties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '', taste_profile: 'Sweet-Tart', origin: '', image: null });
  const [editingVariety, setEditingVariety] = useState(null);

  const fetchVarieties = async () => {
    setIsLoading(true);
    try {
      const response = await manifest.from('apple_varieties').find({ include: ['owner'], sort: { createdAt: 'desc' } });
      setVarieties(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch apple varieties.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVarieties();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, image: file }));
    }
  };

  const resetForm = () => {
    setFormData({ name: '', description: '', taste_profile: 'Sweet-Tart', origin: '', image: null });
    setShowForm(false);
    setEditingVariety(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingVariety) {
        await manifest.from('apple_varieties').update(editingVariety.id, formData);
      } else {
        await manifest.from('apple_varieties').create(formData);
      }
      resetForm();
      fetchVarieties(); // Refresh the list
    } catch (err) {
      console.error('Failed to save variety:', err);
      alert('Could not save the apple variety. Please check the details and try again.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this variety?')) {
      try {
        await manifest.from('apple_varieties').delete(id);
        fetchVarieties(); // Refresh the list
      } catch (err) {
        console.error('Failed to delete variety:', err);
        alert('Could not delete the apple variety.');
      }
    }
  };

  const handleEdit = (variety) => {
    setEditingVariety(variety);
    setFormData({
      name: variety.name || '',
      description: variety.description || '',
      taste_profile: variety.taste_profile || 'Sweet-Tart',
      origin: variety.origin || '',
      image: null, // Don't pre-fill file input, user must select a new one to change it
    });
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
                <span className="text-2xl">🍎</span>
                <span className="ml-2 text-xl font-semibold text-gray-900">Apple Orchard</span>
            </div>
            <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">Welcome, {user.name}!</span>
                <button onClick={onLogout} className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
                  <ArrowRightOnRectangleIcon className="h-5 w-5"/>
                  <span>Logout</span>
                </button>
            </div>
          </div>
        </div>
      </header>

      <main className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Your Apple Varieties</h1>
            <button 
              onClick={() => { setEditingVariety(null); setShowForm(true); }} 
              className="inline-flex items-center gap-x-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
            >
              <PlusIcon className="-ml-0.5 h-5 w-5"/>
              Add Variety
            </button>
          </div>

          {/* Form Modal */}
          {showForm && (
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity z-50 flex items-center justify-center">
              <div className="relative bg-white rounded-lg shadow-xl p-6 w-full max-w-lg m-4">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold">{editingVariety ? 'Edit Apple Variety' : 'Add New Apple Variety'}</h2>
                  <button onClick={resetForm} className="text-gray-400 hover:text-gray-600">
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                  </div>
                  <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea name="description" value={formData.description} onChange={handleInputChange} rows="3" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"></textarea>
                  </div>
                  <div>
                    <label htmlFor="taste_profile" className="block text-sm font-medium text-gray-700">Taste Profile</label>
                    <select name="taste_profile" value={formData.taste_profile} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                      <option>Sweet</option>
                      <option>Tart</option>
                      <option>Sweet-Tart</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="origin" className="block text-sm font-medium text-gray-700">Origin</label>
                    <input type="text" name="origin" value={formData.origin} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                  </div>
                  <div>
                    <label htmlFor="image" className="block text-sm font-medium text-gray-700">Image</label>
                    <input type="file" name="image" onChange={handleFileChange} accept="image/*" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                  </div>
                  <div className="flex justify-end gap-2 pt-4">
                      <button type="button" onClick={resetForm} className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">Cancel</button>
                      <button type="submit" className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500">Save</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Content Grid */}
          <div className="mt-8">
            {isLoading ? (
              <p>Loading varieties...</p>
            ) : error ? (
              <p className="text-red-500">{error}</p>
            ) : varieties.length === 0 ? (
                <div className="text-center bg-white p-12 rounded-lg shadow-sm border border-dashed">
                    <h3 className="text-lg font-medium text-gray-900">No apples yet!</h3>
                    <p className="mt-1 text-sm text-gray-500">Get started by adding your first apple variety.</p>
                    <div className="mt-6">
                        <button onClick={() => setShowForm(true)} className="inline-flex items-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500">
                            <PlusIcon className="-ml-0.5 mr-1.5 h-5 w-5" aria-hidden="true" />
                            Add Apple Variety
                        </button>
                    </div>
                </div>
            ) : (
              <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {varieties.map((variety) => (
                  <li key={variety.id} className="col-span-1 divide-y divide-gray-200 rounded-lg bg-white shadow transition-shadow hover:shadow-lg">
                    <div className="flex w-full items-start justify-between space-x-6 p-6">
                      <div className="flex-1 truncate">
                        <div className="flex items-center space-x-3">
                          <h3 className="truncate text-lg font-medium text-gray-900">{variety.name}</h3>
                          <span className="inline-flex flex-shrink-0 items-center rounded-full bg-blue-50 px-1.5 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20">
                            {variety.taste_profile}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-sm text-gray-500">Origin: {variety.origin || 'N/A'}</p>
                         <p className="mt-2 text-sm text-gray-600 h-10 overflow-hidden">{variety.description}</p>
                         <p className="mt-2 text-xs text-gray-400">Added by: {variety.owner?.name || 'Unknown'}</p>
                      </div>
                     {variety.image && (
                        <img className="h-20 w-20 flex-shrink-0 rounded-md bg-gray-300 object-cover" src={variety.image.thumbnail.url} alt={variety.name} />
                      )}
                    </div>
                    {user.id === variety.owner?.id && (
                        <div>
                            <div className="-mt-px flex divide-x divide-gray-200">
                                <div className="flex w-0 flex-1">
                                    <button onClick={() => handleEdit(variety)} className="relative -mr-px inline-flex w-0 flex-1 items-center justify-center gap-x-3 rounded-bl-lg border border-transparent py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50">
                                        <PencilSquareIcon className="h-5 w-5 text-gray-400" />
                                        Edit
                                    </button>
                                </div>
                                <div className="-ml-px flex w-0 flex-1">
                                    <button onClick={() => handleDelete(variety.id)} className="relative inline-flex w-0 flex-1 items-center justify-center gap-x-3 rounded-br-lg border border-transparent py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50">
                                        <TrashIcon className="h-5 w-5 text-gray-400" />
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
