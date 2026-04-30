import { Category } from '@/src/schemas'
import React from 'react'

interface Props {
    category?: Category
}

export default function BlogCategoryBadge({category}: Props) {
    const categoryDynamicStyles = {
        '--primary-color-category': category?.primaryColor,
        '--secondary-color-category': category?.secondaryColor,
    } as React.CSSProperties

    return (
        <span style={categoryDynamicStyles} className={`text-(--primary-color-category) bg-(--secondary-color-category) font-semibold text-sm capitalize w-fit py-1 px-2 rounded`}>
            {category?.name}
        </span>
    )
}
