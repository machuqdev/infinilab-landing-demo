import { AuthService } from '@/services/auth.service'

export async function verifyPasscode(input: string): Promise<boolean> {
  const user = await AuthService.authenticateUser('', input)
  return Boolean(user)
}

export async function generateSessionToken(): Promise<string> {
  return await AuthService.generateSessionToken()
}

export async function isUserAuthenticated(): Promise<boolean> {
  return await AuthService.isUserAuthenticated()
}

export async function saveAdminConfig(config: { passcode?: string }): Promise<void> {
  if (config.passcode) {
    await AuthService.changePasscode(config.passcode)
  }
}
