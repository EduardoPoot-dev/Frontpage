'use client'

import Link from 'next/link'
import React from 'react'
import { Post } from "@/src/schemas"
import { getRelativeTime } from '@/src/utils'
import BlogCategoryBadge from '@/components/blog/BlogCategoryBadge'

interface Props {
    post: Post
    dynamicStyles: React.CSSProperties
}

export default function DetailedList({ post, dynamicStyles,  }: Props) {

    return (
        <div className='flex gap-4 p-4 md:p-5 border-b border-gray-200'>
            
            <div >
                <div className='flex gap-2'>
                    <span style={dynamicStyles} className={`bg-(--blog-bg) p-2 w-5 h-5 lowercase flex items-center justify-center text-sm rounded text-center  text-white`}>
                        {post.blog.name.at(0)}
                    </span>
                    <h4
                        className='text-gray-500 text-sm font-semibold capitalize'
                    >{post.blog.name}</h4>
                    <span className='text-gray-500 text-sm'>
                        {getRelativeTime(post.updatedAt)}
                    </span>
                </div>

                <Link
                    href={`/posts/${post.id}`}
                    className='font-bold capitalize block pt-2 text-gray-700 hover:underline'
                >{post.name}</Link>

                <p className='text-gray-500 mb-2 line-clamp-2'>
                    {post.content}
                </p>

                <BlogCategoryBadge category={post.blog.category} />
            </div>
        </div>
    )
}
