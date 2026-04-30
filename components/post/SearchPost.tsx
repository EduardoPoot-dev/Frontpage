'use client'

import { useRouter } from "next/navigation"
import { useState } from "react"

export default function SearchPost() {
    const [querySearch, setQuerySearch ] = useState('')
    const router = useRouter()

    const onSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if(e.key === 'Enter') {
            setQuerySearch('')
            router.push(`/search?query=${querySearch}`)
        }
    }

    return (
        <input
            value={querySearch}
            onChange={(e) => setQuerySearch(e.target.value)}
            onKeyDown={onSearch}
            className='px-3 text-sm rounded-lg border border-gray-300 bg-gray-100 py-1'
            placeholder='Search articles...'
        />
    )
}
