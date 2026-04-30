'use server'

import { prisma } from "@/lib/prisma"
import { blogFormSchema } from "@/src/schemas"

export const updateBlog = async (blogId: string, prevState: unknown, formData: FormData) => {
    const data = {
        name: formData.get('name'),
        categoryId: formData.get('categoryId'),
        color: formData.get('color'),
    }

    const result = blogFormSchema.safeParse(data)

    if(result.error) {
        return {
            success: '',
            errors: result.error.issues.map((error) => error.message)
        }
    }

    await prisma.blog.update({
        where: { id: blogId},
        data: {
            name: result.data.name,
            categoryId: +result.data.categoryId,
            color: result.data.color
        }
    })
    
    return {
        success: 'Blog updated correctly',
        errors: []
    }
}