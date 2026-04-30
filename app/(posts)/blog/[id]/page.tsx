import { getBlog } from "@/actions/get-blog.action";
import { getPostsByBlog } from "@/actions/get-post-by-blog-id.action";
import SummaryList from "@/components/post/post-card/cards-types/SummaryList";
import PaginationButtons from "@/components/ui/PaginationButtons";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ id: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function page({ params, searchParams }: Props) {
  const { id } = await params
  const { page } = await searchParams

  const blog = await getBlog(id)
  if (!blog) return notFound()

  const CURRENT_PAGE = Number(page ?? 1)
  const TAKE = 10
  const SKIP = (CURRENT_PAGE - 1) * TAKE

  const { total, posts } = await getPostsByBlog(TAKE, SKIP, id)

  return (
    <>
      <h1 className="text-4xl uppercase font-bold text-center block py-5">{blog.name}</h1>

      {posts.length ? (
        posts.map(post => (
          <SummaryList key={post.id} post={post} />
        ))
      ) : (
        <p className="w-full text-center text-lg"></p>
      )}

      <div className="py-4">
        <PaginationButtons totalPosts={total} limitPosts={TAKE} />
      </div>
    </>
  )
}
