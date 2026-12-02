import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { commitFile, getFileContent } from '@/lib/github'
import type { NavigationData } from '@/types/navigation'

export const runtime = 'edge'

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.accessToken) {
      return new Response('Unauthorized', { status: 401 })
    }

    const { id } = await params
    const data = await getFileContent('src/navsphere/content/navigation.json') as NavigationData

    if (!data.navigationItems || !Array.isArray(data.navigationItems)) {
      throw new Error('无效的导航数据')
    }

    const index = data.navigationItems.findIndex(item => item.id === id)
    if (index === -1) {
      throw new Error('导航项不存在')
    }

    // 移到最前
    const [movedItem] = data.navigationItems.splice(index, 1)
    data.navigationItems.unshift(movedItem)

    await commitFile(
      'src/navsphere/content/navigation.json',
      JSON.stringify(data, null, 2),
      `置顶导航项 - ${id}`,
      session.user.accessToken
    )

    return NextResponse.json(data.navigationItems, { status: 200 })
  } catch (error) {
    console.error('置顶导航项错误:', error)
    return NextResponse.json({
      error: '置顶导航项失败',
      details: (error as Error).message
    }, { status: 500 })
  }
}
