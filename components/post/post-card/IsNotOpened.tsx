import { validateUser } from "@/actions/auth.action"
import { prisma } from "@/lib/prisma"

const openPost = async (postId: string) => {
    const user = await validateUser()

    return await prisma.postRead.findUnique({
        where: {
            userId_postId: {
                userId: user?.id ?? '',
                postId: postId
            }
        }
    })
}

export default async function IsNotOpened({ postId }: { postId: string }) {
    const isOpenPost = await openPost(postId)

    if(isOpenPost) return (
        <div className='min-w-3 h-3 rounded-full text-sm bg-blue-600 mt-5' />
    )
}