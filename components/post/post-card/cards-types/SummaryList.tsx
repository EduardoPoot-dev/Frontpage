'use client'

import Link from 'next/link'
import React from 'react'
import { Post } from "@/src/schemas"
import { getRelativeTime } from '@/src/utils'

interface Props {
    post: Post
    dynamicStyles?: React.CSSProperties
}

export default function SummaryList({ post, dynamicStyles,  }: Props) {
    
    return (
        <div className='flex gap-4 p-5 border-b border-gray-200'>

            <div >
                <div className='flex gap-2'>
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
            </div>
        </div>
    )
}
