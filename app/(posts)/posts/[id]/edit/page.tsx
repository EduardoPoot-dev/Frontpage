import { validateUser } from '@/actions/auth.action'
import { getPost } from "@/actions/get-post.action"
import { notFound, redirect } from 'next/navigation'
import UpdatePostForm from '@/components/post/forms/UpdatePostForm';
import PostForm from '@/components/post/forms/PostForm';

interface Props {
  params: Promise<{ id: string }>;
};

export default async function page(
    { params } : Props
) {
    const { id } = await params

    const user = await validateUser()
    if(!user) return redirect('/')

    const post = await getPost(id)
    if(!post) return notFound()

    return (
        <div className='p-6'>
            <h2 className='text-2xl font-bold'>Edit post</h2>

            <UpdatePostForm postId={post.id}>
                <PostForm 
                    name={post.name}
                    blogId={post.blog.id}
                    content={post.content}
                />
            </UpdatePostForm>
        </div>
    )
}

/**
 * postId={post.id}
                name={post.name}
                blogId={post.blog.id}
                content={post.content}
 */