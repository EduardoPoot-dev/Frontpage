'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { validateUser } from "./auth.action"

export const markAllRead = async () => {
    const user = await validateUser()

    if(!user) {
        return {
            success: '',
            errors: ['No autorizado']
        }
    }

    await prisma.$transaction([
        prisma.user.update({
            where: { id: user.id },
            data: { lastMarkedAllReadAt: new Date() }
        }),
        prisma.postRead.deleteMany({
            where: { userId: user.id }
        })
    ])

    revalidatePath("/")
}