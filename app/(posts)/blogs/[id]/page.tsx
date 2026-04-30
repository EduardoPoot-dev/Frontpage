import { validateUser } from '@/actions/auth.action'
import UpdateBlogForm from '@/components/blog/UpdateBlogForm'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'

const getBlog = async (id: string) => {
  const blog = await prisma.blog.findUnique({
    where: {id}
  })
  return blog
}

export default async function page({params}:{params: Promise<{id: string}>}) {
  const user = await validateUser()
  if(!user) return redirect('/')

  const {id} = await params
  const blog = await getBlog(id)

  if(!blog) return redirect('/')
  
  if(blog.userId !== user.id) redirect('/')

  return (
    <div className='p-6 max-w-4xl mx-auto'>
      <h2 className='text-2xl font-bold'>Edit blog</h2>

      <UpdateBlogForm id={id} name={blog.name} categoryId={blog.categoryId} color={blog.color} />
    </div>
  )
}