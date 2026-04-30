import { validateUser } from '@/actions/auth.action'
import { getBlog } from '@/actions/get-blog.action'
import { getPostsByBlog } from '@/actions/get-post-by-blog-id.action'
import DeleteBlogBtn from '@/components/blog/DeleteBlogBtn'
import PostsTable from '@/components/post/PostsTable'
import PaginationButtons from '@/components/ui/PaginationButtons'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'

interface Props {
  params: Promise<{ id: string }>
  queryParams: Promise<{ [key: string]: string | undefined }>
}


export default async function page({ params, queryParams }: Props) {
  const { id } = await params
  const query = await queryParams

  const user = await validateUser()
  if (!user) return redirect('/')

  const blog = await getBlog(id)
  if (!blog) return notFound()

  const CURRENT_PAGE = Number(query?.page ?? 1)
  const TAKE = 10
  const SKIP = (CURRENT_PAGE - 1) * TAKE

  const { posts, total } = await getPostsByBlog(TAKE, SKIP, id)

  return (
    <div className='p-7'>
      <h1 className='text-2xl font-bold uppercase'>{blog.name}</h1>

      <div className='flex gap-2'>
        <Link
          className='w-fit px-4 py-2 block mt-6 bg-blue-900 text-white rounded text-sm'
          href={`/blogs/${id}`}
        >Edit blog</Link>

        <DeleteBlogBtn blogId={id} />
      </div>

      <h2 className='text-gray-600 mt-5'>Posts:</h2>
      {posts.length ? (
        <>
          <PostsTable posts={posts} />
          <PaginationButtons limitPosts={TAKE} totalPosts={total} />
        </>
      ) : (
        <p className='text-center text-lg'>Not posts yet</p>
      )}
    </div>
  )
}
