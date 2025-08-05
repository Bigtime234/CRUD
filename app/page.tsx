// app/blog/page.tsx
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

async function getAllPosts(): Promise<Post[]> {
  return await db.query.posts.findMany({
    orderBy: (posts, { desc }) => [desc(posts.createdAt)],
    limit: 20
  });
}

export default async function BlogPage() {
  const posts = await getAllPosts();
  
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-amber-400 mb-6">
          Welcome to My Blog
        </h1>
        <p className="text-lg text-gray-400 mb-8">
          Thoughts, stories and ideas
        </p>
        
        <Link 
          href="/create"
          className="bg-gradient-to-r from-blue-500 to-teal-400 hover:from-blue-600 hover:to-teal-500 text-white font-medium px-8 py-3 rounded-full inline-block transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          + Create New Post
        </Link>
      </header>

      <div className="space-y-8">
        {posts.map((post) => (
          <article 
            key={post.id} 
            className="border border-gray-200 rounded-xl p-8 hover:border-amber-200 transition-all duration-300 bg-white shadow-sm hover:shadow-md"
          >
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold text-gray-800 mb-2 hover:text-amber-500 transition-colors">
                <Link href={`/posts/${post.id}`}>
                  {post.title}
                </Link>
              </h2>
              <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded">
                {post.createdAt.toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
            </div>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              {post.content.substring(0, 150)}...
            </p>
            
            <div className="flex flex-wrap gap-3">
              <Link 
                href={`/posts/${post.id}`} 
                className="text-sm font-medium text-blue-500 hover:text-blue-600 hover:underline transition-colors px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100"
              >
                Read More →
              </Link>
              <Link 
                href={`/edit/${post.id}`} 
                className="text-sm font-medium text-green-500 hover:text-green-600 hover:underline transition-colors px-3 py-1.5 rounded-lg bg-green-50 hover:bg-green-100"
              >
                Edit
              </Link>
              <Link 
                href={`/delete/${post.id}`} 
                className="text-sm font-medium text-red-500 hover:text-red-600 hover:underline transition-colors px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100"
              >
                Delete
              </Link>
            </div>
          </article>
        ))}
      </div>

      {posts.length === 0 && (
        <div className="text-center py-16">
          <h3 className="text-xl font-medium text-gray-500 mb-4">
            No posts yet
          </h3>
          <Link 
            href="/create"
            className="text-amber-500 hover:text-amber-600 font-medium underline"
          >
            Create your first post
          </Link>
        </div>
      )}
    </div>
  );
}