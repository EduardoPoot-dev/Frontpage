'use client'

import { useCallback } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/16/solid";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface Props {
    totalPosts: number,
    limitPosts: number
}

/**
 * const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
 
  // Get a new searchParams string by merging the current
  // searchParams with a provided key/value pair
  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString())
      params.set(name, value)
 
      return params.toString()
    },
    [searchParams]
  )
 */

export default function PaginationButtons({ totalPosts, limitPosts }: Props) {
    const MIN_PAGES = 1
    const MAX_PAGES = Math.ceil(totalPosts / limitPosts)

    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()


    const currentPage = Number(searchParams.get('page') || 1)

    const createQueryString = useCallback(
        (name: string, value: string) => {
            const params = new URLSearchParams(searchParams.toString())
            params.set(name, value)

            return params.toString()
        },
        [searchParams]
    )

    const handleChange = (value: number) => {
        const updatedPage = currentPage + value

        if (MIN_PAGES > updatedPage) return
        if (MAX_PAGES < updatedPage) return

        //setSearchParams({ page: `${updatedPage}` })
        router.push(pathname + '?' + createQueryString('page', `${updatedPage}`))
    }

    if(MAX_PAGES > 1) return (
        <nav className="flex justify-center gap-3">
            <button
                className="py-2 px-3 bg-blue-800 cursor-pointer rounded-lg 
                hover:bg-blue-900 text-white transition-colors"
                onClick={() => handleChange(-1)}
            >
                <ChevronLeftIcon width={20} />
            </button>
            <button
                className="py-2 px-3 bg-blue-800 cursor-pointer rounded-lg 
                hover:bg-blue-900 text-white  transition-colors"
                onClick={() => handleChange(1)}
            >
                <ChevronRightIcon width={20} />
            </button>
        </nav>
    )
}