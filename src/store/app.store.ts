import { create } from 'zustand'

import { persist } from 'zustand/middleware'

export enum ViewOptions {
    Grid = 'grid',
    DetailedList = 'detailedList',
    SummaryList = 'summaryList'
}

interface AppState {
    viewType: ViewOptions
    changeViewType: (viewType: ViewOptions) => void
}

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            viewType: ViewOptions.DetailedList,
            changeViewType: (viewType) => {
                set({ viewType })
            },
        }),
        {
            name: 'useAppStore'
        }
    )
)