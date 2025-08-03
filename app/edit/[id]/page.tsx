import React from 'react'
import Link from 'next/link';
import { db } from '@/server';
import { posts } from '@/server/schema';
    import { eq } from 'drizzle-orm';
    import { updatePost } from '@/lib/actions/update-post';

const post = {
    id: 1,
    title: "My first post",
    createdAt: "2025-01-01",
    content: "This is the content of my first post # The Short Story of Ike This is the content of my first post. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
}
export async function getPost(id:string) {
    return await db.query.posts.findFirst({
        where: eq (posts.id,parseInt(id))
    })
}



const page = async ({params}:{params:{id:string}}) => {
    const posts = await getPost(params.id);
 return (
    <div>
        <Link className='text-2xl font-serif' href={`/posts/${post.id}`}>Back to  Post</Link>
        <h1 className='text-2xl text-blue-400 font-sans hover:green text-center'>Edit Page</h1>
        <form action={updatePost}>
            <div>
                <label htmlFor='content' className='block mb-2 '>Edit</label>
                <input type="text" required name='title' id='title' className='border border-gray-300 rounded-lg p-2 w-150' defaultValue={post.title} />
            </div>
            <div className='mt-4'>
                <label htmlFor='content' className='block mb-2'>Content:</label>
                <textarea name="content" id="content" rows={10} className='border border-gray-300 rounded-lg p-2 w-full' defaultValue={post.content}></textarea>
                </div>
                <button className='bg-blue-500 type="submit" hover:bg-green-500 rounded-2xl text-center'>Update Posts</button>

        </form>
      
    </div>
  )
}

export default page
