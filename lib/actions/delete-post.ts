"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/server";
import { posts } from "@/server/schema";
import { eq } from "drizzle-orm";

export async function deletePost(formData: FormData) {
    const id = formData.get('id') as string;

    // Delete the post
    await db
        .delete(posts)
        .where(eq(posts.id, parseInt(id)));

    // Revalidate and redirect
    revalidatePath("/");
    redirect("/");
}