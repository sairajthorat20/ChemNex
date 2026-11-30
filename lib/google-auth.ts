// Google OAuth 2.0 Client Helper

export const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';

export function getGoogleOAuthURL(state: string = 'login'): string {
  if (!GOOGLE_CLIENT_ID) {
    return '';
  }

  const rootUrl = 'https://accounts.google.com/o/oauth2/v2/auth';

  const options = {
    redirect_uri: typeof window !== 'undefined' 
      ? `${window.location.origin}/api/auth/callback/google` 
      : 'http://localhost:3000/api/auth/callback/google',
    client_id: GOOGLE_CLIENT_ID,
    access_type: 'offline',
    response_type: 'code',
    prompt: 'consent',
    scope: [
      'https://www.googleapis.com/auth/userinfo.profile',
      'https://www.googleapis.com/auth/userinfo.email',
    ].join(' '),
    state: state,
  };

  const qs = new URLSearchParams(options);

  return `${rootUrl}?${qs.toString()}`;
}
