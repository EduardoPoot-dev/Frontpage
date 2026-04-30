'use client'

import Link from 'next/link'
import { Post } from '@/src/schemas'
import { getRelativeTime } from '@/src/utils'
import BlogCategoryBadge from '@/components/blog/BlogCategoryBadge'

interface Props {
    post: Post
    dynamicStyles: React.CSSProperties
    
}


export default function GridList({ post, dynamicStyles,  }: Props) {
    

    return (
        <div className='flex gap-4 p-5 border rounded-lg border-gray-200'>            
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

                <p className='text-gray-500 mb-2 line-clamp-2'>
                    {post.content}
                </p>
                
                <BlogCategoryBadge category={post.blog.category}  />
            </div>

            {!post.opened && (
                <div className='min-w-3 h-3 rounded-full text-sm bg-blue-600 mt-5' />
            )}
        </div>
    )
}
