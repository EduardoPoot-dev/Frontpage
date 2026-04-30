

export const usePagination = (currentPage: number) => {
    const TAKE = 10
    const SKIP = (currentPage - 1) * TAKE

    return {
        TAKE, 
        SKIP
    }
}