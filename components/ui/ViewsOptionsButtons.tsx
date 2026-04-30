'use client'


import { useAppStore } from '@/src/store/app.store'
import { ViewOptions } from "@/src/store/app.store"
import { Bars3Icon, Bars4Icon, Squares2X2Icon } from "@heroicons/react/24/outline"

export default function ViewsOptionsButtons() {
    const { changeViewType} = useAppStore()

    const handleChange = (option: ViewOptions) => {
        changeViewType(option)
    }

    return (
        <div className="rounded-lg border border-gray-200 flex">
            <button onClick={() => handleChange(ViewOptions.DetailedList)} className="p-2  text-gray-500">
                <Bars4Icon width={17} />
            </button>
            <button onClick={() => handleChange(ViewOptions.Grid)} className="p-2  text-gray-500 border-x border-x-gray-200">
                <Squares2X2Icon width={17} />
            </button>
            <button onClick={() => handleChange(ViewOptions.SummaryList)} className="p-2  text-gray-500">
                <Bars3Icon width={17} />
            </button>
        </div>
    )
}
