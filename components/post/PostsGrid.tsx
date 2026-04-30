'use client'

import { Post } from "@/src/schemas"
import PostCard from "./post-card/PostCard"
import { useAppStore, ViewOptions } from "@/src/store/app.store"
import PaginationButtons from "../ui/PaginationButtons"

interface Props {
    totalPosts: number
    limitPosts: number
    posts: Post[]
}

export default function PostsGrid({ posts, totalPosts, limitPosts } : Props) {
    const { viewType } = useAppStore()

    return (
        <>
            <section className={`${viewType === ViewOptions.Grid && 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'} p-3 md:p-6`}>
                {posts.length ? (
                    posts.map(post => (
                        <PostCard key={post.id} post={post} />
                    ))
                ) : (
                    <p className={`${viewType === ViewOptions.Grid && 'col-span-3' } text-lg text-center`}>There{"'"}s no blogs</p>
                )}
            </section>

            <PaginationButtons limitPosts={limitPosts} totalPosts={totalPosts} />
        </> 
    )
}
