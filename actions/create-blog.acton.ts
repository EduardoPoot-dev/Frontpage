'use server'

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { blogFormSchema } from "@/src/schemas";
import { headers } from "next/headers";


export const createBlog = async (prevState: unknown, formData: FormData) => {
    const session = await auth.api.getSession({
        headers: await headers(),
    })
    if (!session) {
        throw new Error("No estás autenticado");
    }
    const userId = session.user.id;

    const data = {
        name: formData.get('name'),
        categoryId: formData.get('categoryId'),
        color: formData.get('color')
    }

    const result = blogFormSchema.safeParse(data)
    if(!result.data) {
        return {
            errors: result.error?.issues.map(e => e.message),
            success: ''
        }
    }

    await prisma.blog.create({
        data: {
            name: result.data.name,
            categoryId: +result.data.categoryId,
            color: result.data.color,
            userId,
        }
    })

    return {
        errors: [],
        success: 'blog creado correctamente'
    }
}