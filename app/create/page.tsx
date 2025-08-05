import React from 'react'
import { createPost } from '@/lib/actions/create-post';
import { Plus, FileText, Tag } from 'lucide-react';

const CreatePostPage = () => {
  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50 flex justify-center pt-8 pb-16'>
      <div className="w-full max-w-2xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl mb-6 shadow-2xl">
            <Plus className="w-10 h-10 text-white" strokeWidth={2.5} />
          </div>
          <h1 className='text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 bg-clip-text text-transparent mb-4 tracking-tight'>
            Create Post
          </h1>
          <p className='text-gray-500 text-xl font-medium max-w-lg mx-auto leading-relaxed'>
            Share your thoughts with the world. Write something amazing.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
          <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 px-10 py-8">
            <h2 className="text-2xl font-bold text-white">New Post</h2>
            <p className="text-gray-300 mt-2 text-lg">Create something worth reading</p>
          </div>
          
          <form className='p-10 space-y-10' action={createPost}>
            {/* Title Field */}
            <div className="space-y-3">
              <label className='flex items-center text-lg font-bold text-gray-800 mb-4' htmlFor='title'>
                <Tag className="w-5 h-5 mr-3 text-indigo-500" strokeWidth={2.5} />
                Title
              </label>
              <input 
                type="text" 
                name="title" 
                id="title"
                className='w-full px-6 py-5 text-xl border-2 border-gray-200 rounded-2xl focus:border-indigo-500 focus:ring-8 focus:ring-indigo-100 transition-all duration-300 bg-gray-50/50 focus:bg-white font-medium placeholder:text-gray-400' 
                placeholder="What's your story about?"
                required 
              />
            </div>

            {/* Content Field */}
            <div className="space-y-3">
              <label className='flex items-center text-lg font-bold text-gray-800 mb-4' htmlFor='content'>
                <FileText className="w-5 h-5 mr-3 text-indigo-500" strokeWidth={2.5} />
                Content
              </label>
              <textarea 
                name="content" 
                id="content"
                className='w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-2xl focus:border-indigo-500 focus:ring-8 focus:ring-indigo-100 transition-all duration-300 bg-gray-50/50 focus:bg-white font-medium placeholder:text-gray-400 resize-none leading-relaxed' 
                rows={12}
                placeholder="Tell your story..."
                required
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 pt-8">
              <button 
                type="submit" 
                className='flex-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white text-xl font-bold px-10 py-5 rounded-2xl hover:shadow-2xl focus:outline-none focus:ring-8 focus:ring-purple-200 transform hover:scale-105 transition-all duration-300 shadow-xl'
              >
                Publish Post
              </button>
              
              <button 
                type="button"
                className='flex-1 sm:flex-none bg-gray-100 text-gray-700 text-xl font-bold px-10 py-5 rounded-2xl hover:bg-gray-200 focus:outline-none focus:ring-8 focus:ring-gray-200 transition-all duration-300'
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* Bottom Accent */}
        <div className="mt-16 text-center">
          <div className="inline-block w-32 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"></div>
        </div>
      </div>
    </div>
  )
}

export default CreatePostPage