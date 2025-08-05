"use server"
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/server";
import { posts } from "@/server/schema";
import { eq } from "drizzle-orm";

export async function deletePost(formData: FormData) {
    const id = formData.get("id") as string;

    // Delete the post from the database
    await db.delete(posts).where(eq(posts.id, parseInt(id)));

    // Revalidate the path to update the cache
    revalidatePath("/");
    
    // Redirect to the home page after deletion
    redirect("/");
}