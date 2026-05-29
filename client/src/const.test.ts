import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getLoginUrl } from './const';

describe('getLoginUrl', () => {
  let originalLocation: Location | undefined;

  beforeEach(() => {
    // Mock environment variables safely with vi.stubEnv
    vi.stubEnv('VITE_OAUTH_PORTAL_URL', 'https://auth.example.com');
    vi.stubEnv('VITE_APP_ID', 'test-app-id');

    // Make sure we mock window.location safely for Node.js environments (vitest default environment is node)
    if (typeof window !== 'undefined') {
        originalLocation = window.location;
        Reflect.deleteProperty(window, 'location');
        window.location = {
            ...originalLocation,
            origin: 'https://myapp.com'
        } as Location;
    } else {
        // mock window and location when running in node
        vi.stubGlobal('window', {
            location: {
                origin: 'https://myapp.com'
            }
        });
    }
  });

  afterEach(() => {
    // Unstub environment variables
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();

    if (typeof window !== 'undefined' && originalLocation) {
        window.location = originalLocation;
    }
  });

  it('should generate correct login URL', () => {
    const urlString = getLoginUrl();
    const url = new URL(urlString);

    expect(url.origin).toBe('https://auth.example.com');
    expect(url.pathname).toBe('/app-auth');
    expect(url.searchParams.get('appId')).toBe('test-app-id');
    expect(url.searchParams.get('redirectUri')).toBe('https://myapp.com/api/oauth/callback');
    expect(url.searchParams.get('state')).toBe(btoa('https://myapp.com/api/oauth/callback'));
    expect(url.searchParams.get('type')).toBe('signIn');
  });
});
