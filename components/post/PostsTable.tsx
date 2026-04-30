import { PostWithoutBlogCategory } from "@/src/schemas"
import { PencilSquareIcon } from "@heroicons/react/24/outline"
import Link from "next/link"
import DeletePostBtn from "./DeletePostBtn"

interface Props {
    posts: PostWithoutBlogCategory[]
}


export default async function PostsTable({ posts } : Props) {
    
    return (
        <table className="w-full min-w-2xl">
            <thead>
                <tr className="grid grid-cols-5 p-5 text-left">
                    <th >#</th>
                    <th >Name</th>
                    <th >Created at</th>
                    <th className="col-span-2">Actions</th>
                </tr>
            </thead>

            <tbody className="overflow-x-scroll md:overflow-visible" >
                {posts.map((post, i) => (
                    <tr key={post.id} className="grid grid-cols-5 p-5 border-t border-t-gray-300">
                        <td>{i +1}</td>
                        <td className="uppercase">{post.name}</td>
                        <td>{post.createdAt.toLocaleDateString()}</td>
                        <td className="col-span-2 flex items-center gap-5">
                            <Link href={`/posts/${post.id}/edit`} className="flex gap-2 w-fit rounded px-4 py-1 bg-gray-200 text-sm">
                                <PencilSquareIcon width={15} />
                                Editar
                            </Link>
                            <DeletePostBtn postId={post.id} blogId={post.blogId} />
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}   
