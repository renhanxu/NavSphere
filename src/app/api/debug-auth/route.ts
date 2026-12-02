import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'

export const runtime = 'edge'

export async function GET() {
  const session = await auth()
  const hasToken = !!session?.user?.accessToken
  let ghResult = null
  if (hasToken) {
    try {
      const r = await fetch(
        `https://api.github.com/repos/${process.env.GITHUB_OWNER}/${process.env.GITHUB_REPO}/contents/src/navsphere/content/navigation.json?ref=${process.env.GITHUB_BRANCH || 'main'}`,
        { headers: { Accept: 'application/vnd.github.v3.raw', Authorization: `token ${session.user.accessToken}`, 'User-Agent': 'NavSphere' } }
      )
      ghResult = { status: r.status, ok: r.ok, bodyStart: (await r.text()).slice(0, 120) }
    } catch (e) {
      ghResult = { error: String(e) }
    }
  }
  return NextResponse.json({
    hasSession: !!session?.user,
    hasToken,
    githubApi: ghResult
  })
}