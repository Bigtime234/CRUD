"use server"
import { db } from '@/server';
import { posts } from '@/server/schema';
import { error } from 'console';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import {redirect} from 'next/navigation';

export async function createPost(formData:FormData) {
    const title = formData.get("title") as string
    const content = formData.get("content") as string

if (!title || !content) {
    throw new Error("title and content are required")
}
   await db.insert(posts).values({
    title,
    content,
    createdAt: new Date(),
   })
   revalidatePath('/')
   redirect('/')
}