import React from 'react';
import Link from 'next/link';
import { db } from '@/server';
import { posts } from '@/server/schema'; // Import the posts schema

// Sample data with fixed date format
const allPosts = [
  {
    id: 1,
    title: "My first post",
    createdAt: "2025-01-01", // Fixed date format
    content: "# The Short Story of Ike\n\nThis is the content of my first post. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    id: 2,
    title: "My second post",
    createdAt: "2025-01-02", // Fixed date format
    content: "This is the content of my second post. Lorem ipsum dolor sit amet, consectetur adipiscing elit. # The Short Story of Ike This is the content of my first post. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    id: 3,
    title: "My third post",
    createdAt: "2025-01-03", // Fixed date format
    content: "This is the content of my third post ipsum dolor sit amet, consectetur adipiscing elit. # The Short Story of Ike This is the content of my first post. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  }
];

// Database query function
export async function getPosts() {
  return await db.select().from(posts).orderBy(posts.createdAt);
}

const BlogPage = async () => {
  // Fetch posts from database
  const posts = await getPosts();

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
          <div 
            key={post.id} 
            className="border-2 border-gray-300 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <h2 className="text-xl font-semibold mb-2">
              {post.title}
            </h2>
            
            <p className="text-gray-500 text-sm mb-3">
              Created: {new Date(post.createdAt).toLocaleDateString()}
            </p>
            
            <p className="text-gray-700 mb-4">
              {post.content.substring(0, 100)}...
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link 
                href={`/posts/${post.id}`} 
                className="text-blue-500 hover:text-blue-700 hover:underline transition-colors"
              >
                Read More
              </Link>
              
              <Link 
                href={`/edit/${post.id}`} 
                className="text-green-500 hover:text-green-700 hover:underline transition-colors"
              >
                Edit
              </Link>
              
              <Link 
                href={`/delete/${post.id}`} 
                className="text-red-500 hover:text-red-700 hover:underline transition-colors"
              >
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
              