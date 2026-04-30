import RegisterForm from "@/components/auth/RegisterForm";

export default function page() {
  return (
    <div className='max-w-7xl h-screen mx-auto grid grid-cols-2 gap-5'>
      <div className='h-screen flex items-center'>
        <h1 className='text-5xl font-black w-120'>Create an account and {''}
          <span className='text-blue-800'>manage your post</span>
        </h1>
      </div>

      <div className='flex items-center '>
        <RegisterForm />
      </div>
    </div>
  )
}

// form compent credits: https://www.creative-tim.com/twcomponents/component/basic-form
