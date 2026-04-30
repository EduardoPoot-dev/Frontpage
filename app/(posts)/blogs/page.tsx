import CreateBlogForm from '@/components/blog/CreateBlogForm'

export default function page() {
  return (
    <div className='p-6 max-w-4xl mx-auto'>
      <h2 className='text-2xl font-bold'>Create blog</h2>

      <CreateBlogForm />
    </div>
  )
}
