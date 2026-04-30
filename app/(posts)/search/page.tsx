import HomeNav from '@/components/ui/HomeNav'
import PostsGrid from '@/components/post/PostsGrid'
import { getBlogPosts } from '@/actions/get-blog-post.action'

export default async function page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {
  const queryParam = await searchParams

  const CURRENT_PAGE = Number(queryParam.page ?? 1)
  const TAKE = 10
  const SKIP = (CURRENT_PAGE - 1) * TAKE

  const { total, posts } = await getBlogPosts(TAKE, SKIP, undefined, queryParam.query)

  return (
    <>
      <HomeNav title={`Search: ${queryParam.query}`} />

      <PostsGrid posts={posts} totalPosts={total} limitPosts={TAKE} />
    </>
  )
}
