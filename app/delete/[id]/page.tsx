import React from 'react';
import { db } from '@/server';
import { posts } from '@/server/schema';
import { eq } from 'drizzle-orm';
import { deletePost } from '@/lib/actions/delete-post';

const DeletePage = async ({ params }: { params: { id: string } }) => {
  const post = await db.query.posts.findFirst({
    where: eq(posts.id, parseInt(params.id))
  });

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
            
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Post Not Found</h2>
          <p className="text-gray-600">The post you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-rose-50">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-red-500 to-rose-600 rounded-2xl mb-4 shadow-lg">
             
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent mb-2">
              Delete Post
            </h1>
            <p className="text-gray-600 text-lg">Are you sure you want to delete this post? This action cannot be undone.</p>
          </div>

          {/* Warning Card */}
          <div className="bg-red-50 border-l-4 border-red-400 p-6 mb-8 rounded-r-xl">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">
                  Warning: This action is permanent
                </h3>
                <p className="mt-1 text-sm text-red-700">
                  Once deleted, this post and all its content will be permanently removed and cannot be recovered.
                </p>
              </div>
            </div>
          </div>

          {/* Post Preview Card */}
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden mb-8">
            <div className="bg-gradient-to-r from-gray-700 to-gray-800 px-8 py-6">
              <h2 className="text-xl font-semibold text-white">Post Preview</h2>
              <p className="text-gray-300 mt-1">Review the post you're about to delete</p>
            </div>
            
            <div className="p-8 space-y-6">
              {/* Title Preview */}
              <div>
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                  
                  Post Title
                </label>
                <div className="w-full px-4 py-4 text-lg border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-700">
                  {post.title}
                </div>
              </div>
              
              {/* Content Preview */}
              <div>
                <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                  
                  Post Content
                </label>
                <div className="w-full px-4 py-4 text-lg border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-700 min-h-[200px] whitespace-pre-wrap">
                  {post.content}
                </div>
              </div>

              {/* Post Metadata */}
              <div className="pt-4 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row sm:justify-between text-sm text-gray-500 space-y-2 sm:space-y-0">
                  <div className="flex items-center">
                   
                    Created: {new Date(post.createdAt).toLocaleDateString()}
                  </div>
                  {post.updatedAt && (
                    <div className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      Updated: {new Date(post.updatedAt).toLocaleDateString()}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Confirmation Form */}
          <div className="bg-white rounded-3xl shadow-2xl border border-red-200 overflow-hidden">
            <div className="bg-gradient-to-r from-red-500 to-rose-600 px-8 py-6">
              <h2 className="text-xl font-semibold text-white">Confirm Deletion</h2>
              <p className="text-red-100 mt-1">Click the button below to permanently delete this post</p>
            </div>
            
            <form action={deletePost} className="p-8">
              <input type="hidden" name="id" value={post.id} />
              
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  type="submit" 
                  className="flex-1 bg-gradient-to-r from-red-500 to-rose-600 text-white font-semibold px-8 py-4 rounded-xl hover:from-red-600 hover:to-rose-700 focus:outline-none focus:ring-4 focus:ring-red-200 transform hover:scale-[1.02] transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center group"
                >
                  Delete Post Permanently
                </button>
                
                <button
                  type="button"
                  className="flex-1 sm:flex-none bg-gray-100 text-gray-700 font-semibold px-8 py-4 rounded-xl hover:bg-gray-200 focus:outline-none focus:ring-4 focus:ring-gray-200 transition-all duration-200 flex items-center justify-center"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeletePage;