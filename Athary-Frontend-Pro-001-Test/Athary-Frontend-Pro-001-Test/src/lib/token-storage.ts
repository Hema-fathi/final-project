import type { UserInfoDto } from '@/types/api/auth';

const TOKEN_KEY = 'athary_access_token';
const REFRESH_KEY = 'athary_refresh_token';
const USER_INFO_KEY = 'athary_user_info';

export const tokenStorage = {
  setTokens(accessToken: string, refreshToken: string) {
    sessionStorage.setItem(TOKEN_KEY, accessToken);
    sessionStorage.setItem(REFRESH_KEY, refreshToken);
  },

  getAccessToken(): string | null {
    return sessionStorage.getItem(TOKEN_KEY);
  },

  getRefreshToken(): string | null {
    return sessionStorage.getItem(REFRESH_KEY);
  },

  setUserInfo(user: UserInfoDto) {
    sessionStorage.setItem(USER_INFO_KEY, JSON.stringify(user));
  },

  getUserInfo(): UserInfoDto | null {
    const data = sessionStorage.getItem(USER_INFO_KEY);
    if (!data) return null;
    try {
      return JSON.parse(data) as UserInfoDto;
    } catch {
      return null;
    }
  },

  clear() {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(REFRESH_KEY);
    sessionStorage.removeItem(USER_INFO_KEY);
  },
};
