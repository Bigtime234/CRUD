"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/server";
import { posts } from "@/server/schema";
import { eq } from "drizzle-orm";

export async function updatePost(formData: FormData) {
    const id = formData.get('id') as string;
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;

    // Update the existing post (not insert new one)
    await db
        .update(posts)
        .set({
            title,
            content,
            updatedAt: new Date()
        })
        .where(eq(posts.id, parseInt(id)));

    // Revalidate the path to refresh the data
    revalidatePath("/");
    
    // Redirect to the updated post page
    redirect("/");
}  