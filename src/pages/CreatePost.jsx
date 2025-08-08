import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CreatePost = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    link: '',
    image: null,
    preview: null,
    regions: [],
  });

  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const regionOptions = ['Global', 'Asia', 'Europe', 'USA', 'India', 'Africa'];

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          image: file,
          preview: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || formData.regions.length === 0) {
      toast.error('Please fill in all required fields.');
      return;
    }
    const newPost = {
      title: formData.title,
      description: formData.description,
      link: formData.link,
      regions: formData.regions,
      imageUrl: formData.preview || 'https://placehold.co/600x400',
      author: 'You',
      date: new Date().toISOString(),
      authorImageUrl: 'https://randomuser.me/api/portraits/lego/2.jpg',
      tags: ['new', 'announcement', 'partnership'],
    };
    const existingPosts = JSON.parse(localStorage.getItem('newsPosts') || '[]');
    localStorage.setItem('newsPosts', JSON.stringify([newPost, ...existingPosts]));
    toast.success('Post created successfully!');
    setTimeout(() => navigate('/companynews'), 1200);
  };

  // Count words without removing HTML from stored value
  const getWordCount = () => {
    const plainText = (formData.description || '').replace(/<[^>]+>/g, '').trim();
    return plainText ? plainText.split(/\s+/).filter(Boolean).length : 0;
  };

  // Quill toolbar options
  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['link'],
      ['clean'],
    ],
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 py-12 px-4">
      <div className="w-full max-w-3xl bg-base-100 rounded-xl shadow-xl p-8">
        <h2 className="text-3xl font-semibold text-center text-black mb-8">
          Create New Post
        </h2>

        {/* Image Upload */}
        <div
          className="w-full h-48 border-2 border-dashed border-black rounded-lg cursor-pointer flex items-center justify-center overflow-hidden mb-6 bg-base-100 hover:bg-base-300 transition"
          onClick={() => fileInputRef.current.click()}
        >
          {formData.preview ? (
            <img src={formData.preview} alt="Preview" className="w-full h-full object-cover" />
          ) : (
            <div className="text-center text-primary-content">
              <p className="text-sm font-semibold">Click to upload an image</p>
              <p className="text-xs text-gray-400">Recommended size: 600x400 pixels</p>
            </div>
          )}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageChange}
            accept="image/*"
            className="hidden"
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Title</span>
            </label>
            <input
              name="title"
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, title: e.target.value }))
              }
              required
              className="input input-bordered w-full"
              placeholder="Enter post title"
            />
          </div>

          {/* Description */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Description</span>
            </label>
            <ReactQuill
              theme="snow"
              value={formData.description}
              onChange={(value) => {
                const plainText = value.replace(/<[^>]+>/g, '').trim();
                const words = plainText ? plainText.split(/\s+/).filter(Boolean) : [];
                if (words.length <= 200) {
                  setFormData((prev) => ({ ...prev, description: value }));
                } else {
                  toast.warn('Maximum 200 words allowed.');
                }
              }}
              modules={quillModules}
              className="bg-white rounded-lg"
              placeholder="Write your post description here..."
            />
            <p className="text-sm text-gray-500 mt-1">
              {getWordCount()} / 200 words
            </p>
          </div>

          {/* Regions */}
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Regions</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {regionOptions.map((region) => {
                const selected = formData.regions.includes(region);
                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => {
                      setFormData((prev) => {
                        const isSelected = prev.regions.includes(region);
                        return {
                          ...prev,
                          regions: isSelected
                            ? prev.regions.filter((r) => r !== region)
                            : [...prev.regions, region],
                        };
                      });
                    }}
                    className={`px-4 py-2 rounded-full border transition-all ${
                      selected
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                        : 'bg-base-200 text-gray-700 border-gray-300 hover:bg-blue-100'
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={() => navigate('/companynews')}
              className="btn btn-black"
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-black">
              Add Post
            </button>
          </div>
        </form>
      </div>

      {/* Toast Notifications */}
      <ToastContainer position="top-center" autoClose={2000} hideProgressBar />
    </div>
  );
};

export default CreatePost;