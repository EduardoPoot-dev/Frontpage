'use server'

import { prisma } from "@/lib/prisma"
import { postFormSchema } from "@/src/schemas"

export const createPost = async (prevState: unknown, formData: FormData) => {
    const data = {
        blogId: formData.get('blogId'),
        name: formData.get('name'),
        content: formData.get('content'),
    }

    const result = postFormSchema.safeParse(data)

    if(!result.data) {
        return {
            errors: result.error.issues.map(error => error.message),
            success: ''
        }
    }

    await prisma.post.create({
        data: { ...result.data }
    })

    return {
        errors: [],
        success: 'Post created correctly'
    }
}