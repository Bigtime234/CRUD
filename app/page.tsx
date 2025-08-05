import React from 'react';
import Link from 'next/link';
import { db } from '@/server';
import { posts } from '@/server/schema';

interface Post {
  id: number;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export async function getAllPosts(): Promise<Post[]> {
  return await db.query.posts.findMany({
    orderBy: (posts, { desc }) => [desc(posts.createdAt)], // Newest first
    limit: 20 // Limit to 20 posts
  });
}

const BlogPage = async () => {
  const posts = await getAllPosts();
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-amber-300 text-center mb-8">
        My Blog
      </h1>
      
      <div className="mb-8 text-center">
        <Link 
          href="/create"
          className="bg-blue-500 hover:bg-green-500 text-white px-6 py-3 rounded-2xl inline-block transition-colors duration-200"
        >
          Create New Post
        </Link>
      </div>

      <div className="space-y-6">
        {posts.map((post) => (
          <div key={post.id} className="border-2 border-gray-300 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-semibold mb-2">
              {post.title}
            </h2>
            
            <p className="text-gray-500 text-sm mb-3">
              Created: {post.createdAt.toLocaleDateString()}
            </p>
            
            <p className="text-gray-700 mb-4">
              {post.content.substring(0, 100)}...
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link href={`/posts/${post.id}`} className="text-blue-500 hover:text-blue-700 hover:underline transition-colors">
                Read More
              </Link>
              <Link href={`/edit/${post.id}`} className="text-green-500 hover:text-green-700 hover:underline transition-colors">
                Edit
              </Link>
              <Link href={`/delete/${post.id}`} className="text-red-500 hover:text-red-700 hover:underline transition-colors">
                Delete
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;