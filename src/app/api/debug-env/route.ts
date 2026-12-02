import { NextResponse } from 'next/server'
export const runtime = 'edge'

export async function GET() {
  return NextResponse.json({
    auth_secret_set: !!process.env.AUTH_SECRET,
    github_client_id_set: !!process.env.GITHUB_CLIENT_ID,
    github_client_secret_set: !!process.env.GITHUB_CLIENT_SECRET,
    github_owner_set: !!process.env.GITHUB_OWNER,
    github_repo_set: !!process.env.GITHUB_REPO,
    nextauth_url: process.env.NEXTAUTH_URL || '(unset)',
    nextauth_url_has_api_auth: (process.env.NEXTAUTH_URL || '').endsWith('/api/auth')
  })
}