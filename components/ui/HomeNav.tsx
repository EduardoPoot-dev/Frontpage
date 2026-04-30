'use client'

import { useRouter } from "next/navigation";
import { markAllRead } from "@/actions/marck-all-read.action";
import { validateUser } from "@/actions/auth.action";
import ViewsOptionsButtons from "../ui/ViewsOptionsButtons";

interface Props {
    title: string
}

export default function HomeNav({ title } : Props) {
    const router = useRouter()

    const filterByNewestPosts = () => {
        router.push('/?filterBy=newest')
    }

    const markAllReadPosts = async () => {
        await markAllRead()
    }

    return (
        <div className="p-6 flex flex-col lg:flex-row justify-between items-center md:items-start md:gap-4 lg:gap-0 lg:items-center">
            <div className="flex items-end gap-2">
                <h2 className="text-3xl font-bold">{title}</h2>
                {/* <span className="text-gray-500 text-sm">47 unread</span> */}
            </div>

            <div className="flex flex-wrap mt-10 md:mt-0 md:flex-nowrap flex-row gap-2 items-center">
                <ViewsOptionsButtons />

                <button 
                    onClick={filterByNewestPosts}
                    className="rounded-lg text-sm border border-gray-200 p-2  text-gray-500 font-semibold"
                >
                    Newest
                </button>

                <button 
                    onClick={() => window.location.href = '/'}
                    className="rounded-lg text-sm border border-gray-200 p-2  text-gray-500 font-semibold"
                >
                    Refresh
                </button>

                <button 
                    onClick={ markAllReadPosts }
                    className="rounded-lg text-sm border border-gray-200 p-2  text-gray-500 font-semibold"
                >
                    Mark all read
                </button>



            </div>
        </div>
    )
}
