import { prisma } from "@/lib/prisma"
import type { User } from "@/src/schemas"

export const getBlogPosts = async (
  take: number,
  skip: number,
  user?: User, query?: string
) => {

    const whereClause = {
    AND: [
      ...(user?.id
        ? [
            { createdAt: { gt: user.lastMarkedAllReadAt ?? '' } },
            { readBy: { none: { userId: user.id } } },
          ]
        : []),
      ...(query ? [{ name: { search: query } }] : []),
    ],
  };

  const [total, posts] = await prisma.$transaction([
    prisma.post.count({ where: whereClause }),
    
    prisma.post.findMany({
      where: whereClause,
      take,
      skip,
      include: {
        blog: {
          select: {
            name: true,
            color: true,
            category: {
              select: {
                name: true,
                primaryColor: true,
                secondaryColor: true,
              },
            },
          },
        },
      },
    }),
  ]);

  return { total, posts };
};