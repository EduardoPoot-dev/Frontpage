
interface Props {
    name?: string
    categoryId?: number
    color?: string
}

export default function BlogForm({name, categoryId, color} : Props) {
    return (
        <>
            <div className='grid grid-cols-2 gap-4'>
                <div className="my-5 text-sm">
                    <label htmlFor="username" className="block text-black">Blog name</label>
                    <input defaultValue={name} type="text" name="name" id="blog name" className="rounded-sm px-4 py-3 mt-3 focus:outline-none bg-gray-100 w-full" placeholder="Username" />
                </div>

                <div className="my-5 text-sm">
                    <label htmlFor="category" className="block text-black">Category</label>
                    <select defaultValue={categoryId} name="categoryId" id="categoryId" className="rounded-sm px-4 py-3 mt-3 focus:outline-none bg-gray-100 w-full" >
                        <option value="1">Frontend</option>
                        <option value="2">Design</option>
                        <option value="3">Backend & DevOps</option>
                        <option value="4">General tech</option>
                        <option value="5">AL & ML</option>
                    </select>
                </div>

                <div className="mb-5 text-sm">
                    <label htmlFor="category" className="block  text-black">
                        Color
                    </label>

                    <input defaultValue={color} type="color" name="color"  className="w-25 h-15 rounded-sm px-4 py-3 mt-3 focus:outline-none bg-gray-100 "/>
                </div>
            </div>
        </>
    )
}
