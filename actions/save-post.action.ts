'use server'

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"

export const savePost = async (
    postId: string,
    prevState: unknown
) => {
    // TODO: configure postid & userid by unique in save schema
    const session = await auth.api.getSession({
        headers: await headers(),
    })

    // const postExist = await prisma.saved.findFirst({
    //     where: {
    //         userId: session?.user.id,
    //         postId: postId
    //     }
    // })
    // if(!postExist) {
    //     return {
    //         success: '',
    //         errors: ['Post not found']
    //     }
    // }

    await prisma.saved.create({
        data: {
            userId: session?.user.id ?? '',
            postId: postId
        }
    })

    return {
        success: 'Post saved correctly',
        errors: []
    }
}