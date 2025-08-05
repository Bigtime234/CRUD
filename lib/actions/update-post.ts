"use server"
import { db } from '@/server';
import { posts } from '@/server/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function updatePost(formData: FormData) {
    const id = formData.get("id") as string; // Get ID from FormData
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;

    await db.update(posts)
    .set({
        title,
        content,
        updatedAt: new Date(),
    })
    .where(eq(posts.id, parseInt(id)));
    
    revalidatePath("/");
    redirect("/");
}