import { prisma } from '@/lib/prisma'
import HomeNav from '@/components/ui/HomeNav'
import PostsGrid from '@/components/post/PostsGrid'
import { validateUser } from '@/actions/auth.action'
import { redirect } from 'next/navigation'

const getFavoriteBlogPosts = async (take: number, skip: number, userId: string) => {

  const whereClause = { userId };

  const [total, savedPosts] = await prisma.$transaction([
    // Obtener el total de favoritos del usuario
    prisma.saved.count({ where: whereClause }),

    // Obtener los registros paginados
    prisma.saved.findMany({
      where: whereClause,
      take,
      skip,
      include: {
        post: {
          include: {
            blog: {
              select: {
                name: true,
                color: true,
                category: {
                  select: {
                    name: true,
                    primaryColor: true,
                    secondaryColor: true
                  }
                }
              }
            }
          }
        }
      }
    })
  ]);

  const parsedPost = savedPosts.map(post => post.post)

  return {
    favoriteBlogPosts: parsedPost,
    total
  }
}

interface Props {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function page({ searchParams }: Props) {
  const query = await searchParams
  const user = await validateUser()

  const CURRENT_PAGE = Number(query.page ?? 1)
  const TAKE = 10
  const SKIP = (CURRENT_PAGE - 1) * TAKE

  if (!user) {
    return redirect('/')
  }

  const {favoriteBlogPosts, total } = await getFavoriteBlogPosts(TAKE, SKIP, user.id)

  return (
    <>
      <HomeNav title='Favorites' />

      <PostsGrid posts={favoriteBlogPosts} totalPosts={total} limitPosts={TAKE} />
    </>
  )
}
