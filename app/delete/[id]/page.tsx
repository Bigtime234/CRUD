import React from 'react';
import Link from 'next/link';
import { db } from '@/server';
import { posts } from '@/server/schema';
import { eq } from 'drizzle-orm';
import { deletePost } from '@/lib/actions/delete-post';

// Database function to get a single post
export async function getPost(id: string) {
  return await db.query.posts.findFirst({
    where: eq(posts.id, parseInt(id))
  });
}

const DeletePage = async ({ params }: { params: { id: string } }) => {
  // Fetch the actual post from database
  const post = await getPost(params.id);

  // Handle case where post doesn't exist
  if (!post) {
    return (
      <div>
        <Link className="text-2xl font-serif" href="/">Back to Posts</Link>
        <p className="text-red-500 mt-4">Post not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Link 
        className="text-2xl font-serif text-blue-500 hover:underline" 
        href={`/posts/${post.id}`}
      >
        Back to Post
      </Link>
      
      <h1 className="text-2xl text-red-500 font-sans text-center mt-4 mb-6">
        Delete Post
      </h1>
      
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-2">Are you sure?</h2>
        <p className="text-gray-700 mb-4">
          You are about to delete "<strong>{post.title}</strong>". This action cannot be undone.
        </p>
        
        <div className="bg-gray-100 p-4 rounded border mb-4">
          <h3 className="font-semibold mb-2">Preview:</h3>
          <p className="text-sm text-gray-600">
            {post.content.substring(0, 150)}...
          </p>
        </div>
      </div>
      
      <div className="flex gap-4 justify-center">
        <Link 
          href={`/posts/${post.id}`}
          className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg transition-colors"
        >
          Cancel
        </Link>
        
        <form action={deletePost} className="inline">
          <input type="hidden" name="id" value={post.id} />
          <button 
            type="submit"
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Delete Post
          </button>
        </form>
      </div>
    </div>
  );
};

export default DeletePage;