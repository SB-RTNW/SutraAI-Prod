import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'

/** Production API routes require a signed-in user; development matches client AuthGate (open). */
export async function requireApiSession(): Promise<
  { ok: true } | { ok: false; status: 401; body: { error: string } }
> {
  if (process.env.NODE_ENV === 'development') {
    return { ok: true }
  }
  const session = await getServerSession(authOptions)
  if (!session?.user) {
    return { ok: false, status: 401, body: { error: 'Unauthorized' } }
  }
  return { ok: true }
}
