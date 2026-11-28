import React, { useState, useEffect } from 'react';
import { getUserProfile, updateUserProfile } from '../../api/userApi';
import { MdPerson, MdEmail, MdPhone, MdLocationOn, MdLock, MdSave, MdEdit, MdArrowBack, MdLogout } from 'react-icons/md';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { useAuth } from '../../context/AuthContext';

const ProfilePage = () => {
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [passwords, setPasswords] = useState({
    OldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswordFields, setShowPasswordFields] = useState(false);
  const navigate = useNavigate();
  const { logoutUser } = useAuth();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await getUserProfile();
      setUserData(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching profile:', error);
      toast.error('Failed to load profile information');
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords({ ...passwords, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validations
    if (showPasswordFields) {
      if (!passwords.OldPassword || !passwords.newPassword) {
        toast.error('Please enter both old and new passwords');
        return;
      }
      if (passwords.newPassword !== passwords.confirmPassword) {
        toast.error('Passwords do not match');
        return;
      }
    }

    try {
      const updateData = {
        name: userData.name,
        phone: userData.phone,
        address: userData.address,
      };

      if (showPasswordFields) {
        updateData.OldPassword = passwords.OldPassword;
        updateData.newPassword = passwords.newPassword;
      }

      await updateUserProfile(updateData);
      toast.success('Profile updated successfully');
      setEditing(false);
      setShowPasswordFields(false);
      setPasswords({ OldPassword: '', newPassword: '', confirmPassword: '' });
      fetchProfile();
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error(error.response?.data?.message || 'Failed to update profile');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
          >
            <MdArrowBack size={20} className="mr-1" />
            Back
          </button>
          <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
          <div className="flex items-center gap-3">
            {!editing ? (
              <>
                <button 
                  onClick={() => setEditing(true)}
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all shadow-md active:scale-95"
                >
                  <MdEdit /> Edit Profile
                </button>
                <button 
                  onClick={() => {
                    logoutUser();
                    navigate('/');
                    toast.success('Logged out successfully');
                  }}
                  className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition-all active:scale-95 font-medium border border-red-100"
                >
                  <MdLogout /> Logout
                </button>
              </>
            ) : (
              <button 
                onClick={() => {
                  setEditing(false);
                  setShowPasswordFields(false);
                  fetchProfile();
                }}
                className="text-gray-500 hover:text-red-500 font-medium bg-gray-100 px-4 py-2 rounded-lg transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 transition-all duration-300">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 h-32 relative">
            <div className="absolute -bottom-12 left-8 p-1 bg-white rounded-full shadow-lg">
              <div className="bg-blue-100 rounded-full w-24 h-24 flex items-center justify-center text-blue-600 text-4xl font-bold">
                {userData.name?.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>

          <div className="pt-16 pb-10 px-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-500 flex items-center gap-2">
                    <MdPerson className="text-blue-500" /> Full Name
                  </label>
                  {editing ? (
                    <input
                      type="text"
                      name="name"
                      value={userData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                    />
                  ) : (
                    <p className="text-lg text-gray-800 font-medium bg-white px-4 py-3 rounded-xl border border-transparent">
                      {userData.name}
                    </p>
                  )}
                </div>

                {/* Email (Read Only) */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-500 flex items-center gap-2">
                    <MdEmail className="text-blue-500" /> Email Address
                  </label>
                  <p className="text-lg text-gray-800 font-medium bg-gray-50 px-4 py-3 rounded-xl border border-gray-100">
                    {userData.email}
                  </p>
                  <span className="text-[10px] text-gray-400 italic">* Email cannot be changed</span>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-500 flex items-center gap-2">
                    <MdPhone className="text-blue-500" /> Phone Number
                  </label>
                  {editing ? (
                    <input
                      type="text"
                      name="phone"
                      value={userData.phone || ''}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                    />
                  ) : (
                    <p className="text-lg text-gray-800 font-medium bg-white px-4 py-3 rounded-xl border border-transparent">
                      {userData.phone || 'Not provided'}
                    </p>
                  )}
                </div>

                {/* Address */}
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-semibold text-gray-500 flex items-center gap-2">
                    <MdLocationOn className="text-blue-500" /> Delivery Address
                  </label>
                  {editing ? (
                    <textarea
                      name="address"
                      value={userData.address || ''}
                      onChange={handleInputChange}
                      rows="3"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none resize-none"
                    />
                  ) : (
                    <p className="text-lg text-gray-800 font-medium bg-white px-4 py-3 rounded-xl border border-transparent min-h-[50px]">
                      {userData.address || 'Not provided'}
                    </p>
                  )}
                </div>
              </div>

              {editing && (
                <div className="border-t border-gray-100 pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                      <MdLock className="text-indigo-500" /> Password Settings
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowPasswordFields(!showPasswordFields)}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800 uppercase tracking-wider"
                    >
                      {showPasswordFields ? 'Cancel Password Change' : 'Change Password?'}
                    </button>
                  </div>

                  {showPasswordFields && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-in fade-in duration-300">
                      <div>
                        <input
                          type="password"
                          name="OldPassword"
                          placeholder="Current Password"
                          value={passwords.OldPassword}
                          onChange={handlePasswordChange}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                      <div>
                        <input
                          type="password"
                          name="newPassword"
                          placeholder="New Password"
                          value={passwords.newPassword}
                          onChange={handlePasswordChange}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                      <div>
                        <input
                          type="password"
                          name="confirmPassword"
                          placeholder="Confirm New Password"
                          value={passwords.confirmPassword}
                          onChange={handlePasswordChange}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {editing && (
                <div className="flex justify-end pt-4">
                  <button
                    type="submit"
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg active:scale-95 transform"
                  >
                    <MdSave size={20} /> Save Changes
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProfilePage;
