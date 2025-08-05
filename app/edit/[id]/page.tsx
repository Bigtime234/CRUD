import React from 'react';
import { db } from '@/server';
import { posts } from '@/server/schema';
import { eq } from 'drizzle-orm';
import { updatePost } from '@/lib/actions/update-post';
import { AlertCircle, Edit3, Tag, FileText, Save } from 'lucide-react';

const EditPage = async ({ params }: { params: { id: string } }) => {
  // Get the post to edit
  const post = await db.query.posts.findFirst({
    where: eq(posts.id, parseInt(params.id))
  });

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex items-center justify-center p-6">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-12 text-center border border-white/20">
          <div className="w-20 h-20 mx-auto mb-6 bg-red-50 rounded-3xl flex items-center justify-center">
            <AlertCircle className="w-10 h-10 text-red-500" strokeWidth={2} />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Post Not Found</h2>
          <p className="text-gray-600 text-lg">The post you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-3xl mb-8 shadow-2xl">
              <Edit3 className="w-12 h-12 text-white" strokeWidth={2.5} />
            </div>
            <h1 className="text-6xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 bg-clip-text text-transparent mb-6 tracking-tight">
              Edit Post
            </h1>
            <p className="text-gray-500 text-xl font-medium max-w-2xl mx-auto leading-relaxed">
              Refine your thoughts and make your story even better
            </p>
          </div>

          {/* Main Form Card */}
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden mb-12">
            <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 px-12 py-10">
              <h2 className="text-3xl font-bold text-white mb-2">Update Your Story</h2>
              <p className="text-gray-300 text-lg">Make the changes you need</p>
            </div>
            
            <form action={updatePost} className="p-12 space-y-12">
              <input type="hidden" name="id" value={post.id} />
              
              {/* Title Field */}
              <div className="space-y-4">
                <label className="flex items-center text-xl font-bold text-gray-800 mb-6">
                  <Tag className="w-6 h-6 mr-4 text-indigo-500" strokeWidth={2.5} />
                  Post Title
                </label>
                <input 
                  type="text" 
                  name="title" 
                  defaultValue={post.title}
                  className="w-full px-8 py-6 text-2xl border-2 border-gray-200 rounded-2xl focus:border-indigo-500 focus:ring-8 focus:ring-indigo-100 transition-all duration-300 bg-gray-50/50 focus:bg-white font-medium placeholder:text-gray-400 shadow-sm" 
                  placeholder="What's your story about?"
                  required 
                />
              </div>
              
              {/* Content Field */}
              <div className="space-y-4">
                <label className="flex items-center text-xl font-bold text-gray-800 mb-6">
                  <FileText className="w-6 h-6 mr-4 text-indigo-500" strokeWidth={2.5} />
                  Post Content
                </label>
                <textarea 
                  name="content" 
                  defaultValue={post.content}
                  className="w-full px-8 py-6 text-lg border-2 border-gray-200 rounded-2xl focus:border-indigo-500 focus:ring-8 focus:ring-indigo-100 transition-all duration-300 bg-gray-50/50 focus:bg-white font-medium placeholder:text-gray-400 resize-none leading-relaxed shadow-sm" 
                  rows={14}
                  placeholder="Tell your story..."
                  required 
                />
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-8 pt-10">
                <button 
                  type="submit" 
                  className="flex-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white text-xl font-bold px-12 py-6 rounded-2xl hover:shadow-2xl focus:outline-none focus:ring-8 focus:ring-purple-200 transform hover:scale-105 transition-all duration-300 shadow-xl flex items-center justify-center group"
                >
                  <Save className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform duration-200" strokeWidth={2.5} />
                  Save Changes
                </button>
                
                <button 
                  type="button"
                  className="flex-1 sm:flex-none bg-gray-100 text-gray-700 text-xl font-bold px-12 py-6 rounded-2xl hover:bg-gray-200 focus:outline-none focus:ring-8 focus:ring-gray-200 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
          
          {/* Post Metadata Card */}
          <div className="text-center">
            <div className="inline-block bg-white/60 backdrop-blur-xl rounded-2xl px-8 py-4 border border-white/20 shadow-lg">
              <p className="text-gray-600 font-medium">
                Last updated: <span className="font-bold text-gray-800">{new Date(post.updatedAt || post.createdAt).toLocaleDateString()}</span>
              </p>
            </div>
          </div>

          {/* Bottom Accent */}
          <div className="mt-20 text-center">
            <div className="inline-block w-40 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditPage;