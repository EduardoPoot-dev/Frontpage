'use client'

import { Post } from "@/src/schemas"
import { useAppStore, ViewOptions } from "@/src/store/app.store"
import SummaryList from "./cards-types/SummaryList"
import GridList from "./cards-types/GridList"
import DetailedList from "./cards-types/DetailedList"

interface Props {
  post: Post
}

function renderView (
  viewType: ViewOptions, 
  post: Post, 
) {
  const dynamicStyles = {
    '--blog-bg': post.blog.color,
    '--category-bg': post.blog.category
  } as React.CSSProperties

  if (viewType === ViewOptions.SummaryList) {
    return <SummaryList post={post} dynamicStyles={dynamicStyles} ></SummaryList>
  }
  if (viewType === ViewOptions.DetailedList) {
    return <DetailedList post={post} dynamicStyles={dynamicStyles} ></DetailedList>
  }
  if (viewType === ViewOptions.Grid) {
    return <GridList post={post} dynamicStyles={dynamicStyles} ></GridList>
  }
}

export default function PostCard({ post }: Props) {
  const { viewType } = useAppStore()

  return (
    <>
      {renderView(viewType, post)}
    </>
  )

}
