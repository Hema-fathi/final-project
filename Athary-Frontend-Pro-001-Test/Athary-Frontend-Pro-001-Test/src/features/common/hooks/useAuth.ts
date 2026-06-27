import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authService } from '@/features/auth/services/auth.service';
import { queryKeys } from '@/lib/query-keys';
import type { LoginRequest, RegisterRequest, OAuthLoginRequest, VerifyEmailRequest, ResendVerificationRequest } from '@/types/api/auth';
import { tokenStorage } from '@/lib/token-storage';
import { useAppContext } from '@/providers/AppProvider';

export function useAuth() {
  const queryClient = useQueryClient();
  const { handleLoginSuccess, handleLogout: clearGlobalState } = useAppContext();

  const sessionsQuery = useQuery({
    queryKey: queryKeys.auth.sessions(),
    queryFn: () => authService.getActiveSessions(),
  });

  const loginMutation = useMutation({
    mutationFn: (data: LoginRequest) => authService.login(data),
    onSuccess: (res: any) => {
      console.log('[Athary Auth] Raw login response:', JSON.stringify(res, null, 2));

      // The response could be in multiple shapes depending on backend:
      // Shape 1: res = { accessToken, refreshToken, user, ... }  (direct AuthResponse)
      // Shape 2: res = { success, data: { accessToken, refreshToken, user, ... } }  (ApiResponse envelope)
      // Shape 3: res = { data: { accessToken, ... } }  (nested)
      // We also handle PascalCase variants from .NET backends.

      function findToken(obj: any): { token: string; refresh: string; user: any } | null {
        if (!obj || typeof obj !== 'object') return null;
        const t = obj.accessToken || obj.AccessToken || obj.token || obj.Token;
        if (t && typeof t === 'string') {
          return {
            token: t,
            refresh: obj.refreshToken || obj.RefreshToken || '',
            user: obj.user || obj.User || null,
          };
        }
        // Try one level deeper
        if (obj.data) return findToken(obj.data);
        if (obj.result) return findToken(obj.result);
        return null;
      }

      const found = findToken(res);

      if (found && found.token) {
        console.log('[Athary Auth] Token found, user:', found.user);
        tokenStorage.setTokens(found.token, found.refresh);
        if (found.user) {
          tokenStorage.setUserInfo(found.user);
          handleLoginSuccess(found.user);
        }
      } else {
        console.error('[Athary Auth] Login response missing token. Full response:', res);
      }
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.all });
    },
  });

  const registerMutation = useMutation({
    mutationFn: (data: RegisterRequest) => authService.register(data),
  });

  const verifyEmailMutation = useMutation({
    mutationFn: (data: VerifyEmailRequest) => authService.verifyEmail(data),
  });

  const resendVerificationMutation = useMutation({
    mutationFn: (data: ResendVerificationRequest) => authService.resendVerification(data),
  });

  const logoutMutation = useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      tokenStorage.clear();
      clearGlobalState();
      queryClient.clear();
      window.location.href = '/auth';
    },
    onError: () => {
      // Even if API call fails, clear local state
      tokenStorage.clear();
      clearGlobalState();
      queryClient.clear();
      window.location.href = '/auth';
    }
  });

  const loginWithOAuthMutation = useMutation({
    mutationFn: (data: OAuthLoginRequest) => authService.loginWithOAuth(data),
    onSuccess: (res: any) => {
      const actualRes = res.data || res;
      const token = actualRes.accessToken || actualRes.AccessToken;
      const refresh = actualRes.refreshToken || actualRes.RefreshToken;
      const user = actualRes.user || actualRes.User;

      if (token) {
        tokenStorage.setTokens(token, refresh);
        tokenStorage.setUserInfo(user);
        handleLoginSuccess(user);
      } else {
        console.error('OAuth Login response missing token:', res);
      }
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.all });
    },
  });

  const revokeSessionMutation = useMutation({
    mutationFn: (id: string) => authService.revokeSession(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.sessions() });
    },
  });

  const revokeAllSessionsMutation = useMutation({
    mutationFn: () => authService.revokeAllSessions(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.sessions() });
    },
  });

  return {
    sessions: sessionsQuery.data?.data,
    isSessionsLoading: sessionsQuery.isLoading,
    login: loginMutation.mutate,
    loginAsync: loginMutation.mutateAsync,
    isLoginPending: loginMutation.isPending,
    loginError: loginMutation.error,
    register: registerMutation.mutate,
    isRegisterPending: registerMutation.isPending,
    registerError: registerMutation.error,
    verifyEmail: verifyEmailMutation.mutate,
    isVerifyEmailPending: verifyEmailMutation.isPending,
    verifyEmailError: verifyEmailMutation.error,
    resendVerification: resendVerificationMutation.mutate,
    isResendVerificationPending: resendVerificationMutation.isPending,
    resendVerificationError: resendVerificationMutation.error,
    logout: logoutMutation.mutate,
    isLogoutPending: logoutMutation.isPending,
    loginWithOAuth: loginWithOAuthMutation.mutate,
    isOAuthPending: loginWithOAuthMutation.isPending,
    revokeSession: revokeSessionMutation.mutate,
    revokeAllSessions: revokeAllSessionsMutation.mutate,
  };
}
