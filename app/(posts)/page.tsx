import HomeNav from '@/components/ui/HomeNav'
import PostsGrid from '@/components/post/PostsGrid'
import { validateUser } from '@/actions/auth.action'
import { getBlogPosts } from '@/actions/get-blog-post.action'

interface Props {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function page({ searchParams }: Props) {
    const query = await searchParams
    const user = await validateUser()

    const CURRENT_PAGE = Number(query.page ?? 1) 
    const TAKE = 10
    const SKIP = (CURRENT_PAGE - 1) * TAKE

    const filterNewestPosts = query.filterBy === 'newest' ? user : undefined
    const { total, posts } = await getBlogPosts(TAKE, SKIP, filterNewestPosts)

    return (
        <>
            <HomeNav title='All items' />

            <PostsGrid 
                limitPosts={TAKE}
                posts={posts} 
                totalPosts={total} 
            />
        </>
    )
}
