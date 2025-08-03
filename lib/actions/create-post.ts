'use server';

import { redirect } from 'next/navigation';
import { db } from '@/server';
import { posts } from '@/server/schema';
import { revalidatePath } from 'next/cache';

export async function createPost(formData: FormData) {
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;
    
    // Insert the post into the database
    await db.insert(posts).values({
        title,
        content,
        createdAt: new Date(),
        updatedAt: new Date()
    });
    
    // Refresh the home page and redirect
    revalidatePath('/');
    redirect('/');
}