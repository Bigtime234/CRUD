import React from 'react';
import Link from 'next/link';
import { db } from '@/server';
import { posts } from '@/server/schema';
import { eq } from 'drizzle-orm';

// Database function to get a single post
export async function getPost(id: string) {
  return db.query.posts.findFirst({
    where: eq(posts.id, parseInt(id))
  });
}

const PostPage = async ({ params }: {
  params: { id: string }
}) => {
  // Fetch the post from database
  const post = await getPost(params.id);

  // Handle case where post doesn't exist
  if (!post) {
    return (
      <div className="border-2 border-gray-300 rounded-lg p-4 m-4">
        <Link className="text-2xl font-serif" href="/">Back to all Posts</Link>
        <p className="text-red-500 mt-4">Post not found</p>
      </div>
    );
  }

  return (
    <div className="border-2 border-gray-300 rounded-lg p-4 m-4">
      <Link className="text-2xl font-serif" href="/">Back to all Posts</Link>
      
      <article className="mt-6">
        <h1 className="text-amber-500 text-3xl font-bold mb-4">{post.title}</h1>
        
        <div className="text-gray-500 text-sm mb-4 space-y-1">
          <p>Created: {new Date(post.createdAt).toLocaleDateString()}</p>
          <p>Updated: {new Date(post.updatedAt).toLocaleDateString()}</p>
        </div>
        
        <div className="prose max-w-none">
          <p className="whitespace-pre-wrap">{post.content}</p>
        </div>
      </article>

      <div className="space-x-4 mt-6">
        <Link 
          href={`/edit/${post.id}`} 
          className="text-blue-500 hover:underline hover:text-blue-800 mt-2 inline-block"
        >
          Edit
        </Link>
        
        <Link 
          href={`/delete/${post.id}`} 
          className="text-red-500 hover:underline hover:text-red-800 mt-2 inline-block"
        >
          Delete Post
        </Link>
      </div>
    </div>
  );
};

export default PostPage;