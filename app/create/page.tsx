
import Link from 'next/link'
import React from 'react'
import { createPost } from '@/lib/actions/create-post'

const page = () => {
    return (
        <div className="p-6 max-w-2xl mx-auto">
            <Link 
                className='inline-block text-2xl font-serif text-blue-600 hover:text-blue-800 mb-6' 
                href="/"
            >
                ← Back to all Posts
            </Link>
            
            <h1 className='text-3xl text-blue-400 font-sans text-center mb-8'>
                Create New Post
            </h1>
            
            <form action={createPost} className="space-y-6">
                <div>
                    <label htmlFor='title' className='block mb-2 text-lg font-medium text-gray-700'>
                        Title:
                    </label>
                    <input 
                        type="text" 
                        required 
                        name='title' 
                        id='title' 
                        className='border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent' 
                        placeholder="Enter an engaging title for your post"
                    />
                </div>
                
                <div>
                    <label htmlFor='content' className='block mb-2 text-lg font-medium text-gray-700'>
                        Content:
                    </label>
                    <textarea 
                        required
                        name="content" 
                        id="content" 
                        rows={12} 
                        className='border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical'
                        placeholder="Write your post content here..."
                    />
                </div>
                
                <button 
                    type="submit" 
                    className='bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-medium text-lg py-3 px-8 rounded-lg transition-colors duration-200 w-full disabled:opacity-50 disabled:cursor-not-allowed'
                >
                    Create Post
                </button>
            </form>
        </div>
    )
}

export default page