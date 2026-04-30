import { validateUser } from '@/actions/auth.action'
import CreatePostForm from '@/components/post/forms/CreatePostForm'
import PostForm from '@/components/post/forms/PostForm'
import { redirect } from 'next/navigation'

export default async function page() {
  const user = await validateUser()

  if(!user) {
    return redirect('/')
  }
  
  return (
    <div className='p-4'>
        <h2 className='text-2xl font-bold'>Create a post</h2>

        <CreatePostForm  >
          <PostForm  />
        </CreatePostForm>
    </div>
  )
}
