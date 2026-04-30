import { validateUser } from "@/actions/auth.action"
import { markPostWithOpened } from "@/actions/marck-post-with-opened.action"
import DeleteSavedPostBtn from "@/components/post/DeleteSavedPostBtn"
import SavePostBtn from "@/components/post/SavePostBtn"
import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import { getPost } from "@/actions/get-post.action"

const isSavedPost = async (postId: string, userId?: string) => {
  const postExist = await prisma.saved.findFirst({
    where: {
      userId: userId,
      postId: postId
    }
  })

  return postExist ? true : false
}

export default async function page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const user = await validateUser()
  const post = await getPost(id)

  if(!post) {
    return notFound()
  }

  if(user) {
    markPostWithOpened(user.id, post.id)
  }
  const savedPost = await isSavedPost(id, user?.id)

  if (post) return (
    <div className='p-6 md:p-12 mx-auto'>
      <div className="">
        <h1 className="text-3xl font-bold capitalize">{post.name}</h1>

        <p className="mt-3 text-sm">
          <span className="font-semibold">Created By: {''}</span>
          {post.blog.name}
        </p>

        {user && (
          <div className="py-3">
            {savedPost ? (
              <DeleteSavedPostBtn postId={post.id} />
            ) : (
              <SavePostBtn postId={post.id} />
            )}
          </div>
          )}
      </div>

      <p className="mt-5">{post.content}</p>

    </div>
  )
}
