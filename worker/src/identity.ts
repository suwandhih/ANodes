import * as oidc from 'openid-client';
import { invalid, normalizeEmail, PREFIX } from './protocol.ts';
import type { Identity } from './storage.ts';

export type Attempt = { state: string; nonce: string; verifier: string };
export interface Provider {
  authorize(origin: string): Promise<Attempt & { url: URL }>;
  verify(url: URL, attempt: Attempt): Promise<Identity>;
}

type Config = { issuer: string; clientId: string; secret: string };
export function identityProvider(env: Config, customFetch?: oidc.CustomFetch): Provider {
  let discovered: Promise<oidc.Configuration> | undefined;
  function config() {
    discovered ??= oidc.discovery(new URL(env.issuer), env.clientId,
      { id_token_signed_response_alg: 'RS256' }, oidc.ClientSecretPost(env.secret),
      { [oidc.customFetch]: customFetch, execute: [oidc.enableNonRepudiationChecks] }).then(found => {
        const metadata = found.serverMetadata();
        if (metadata.issuer !== env.issuer || !metadata.jwks_uri || !metadata.token_endpoint ||
          !metadata.authorization_endpoint || !metadata.code_challenge_methods_supported?.includes('S256')) {
          throw new Error('Unsupported identity provider configuration');
        }
        return found;
      });
    return discovered;
  }
  return {
    async authorize(origin) {
      const state = oidc.randomState();
      const nonce = oidc.randomNonce();
      const verifier = oidc.randomPKCECodeVerifier();
      const url = oidc.buildAuthorizationUrl(await config(), {
        redirect_uri: `${origin}${PREFIX}/auth/callback`, scope: 'openid email', response_type: 'code',
        state, nonce, code_challenge: await oidc.calculatePKCECodeChallenge(verifier), code_challenge_method: 'S256',
      });
      if (url.protocol !== 'https:') throw new Error('Insecure authorization endpoint');
      return { state, nonce, verifier, url };
    },
    async verify(url, attempt) {
      const response = await oidc.authorizationCodeGrant(await config(), url, {
        expectedState: attempt.state, expectedNonce: attempt.nonce, pkceCodeVerifier: attempt.verifier,
      });
      const claims = response.claims();
      const email = normalizeEmail(claims?.email);
      if (!claims || claims.iss !== env.issuer || typeof claims.sub !== 'string' ||
        !claims.sub || claims.sub.length > 255 || claims.email_verified !== true || !email ||
        (Array.isArray(claims.aud) && claims.aud.length > 1 && claims.azp !== env.clientId) ||
        (claims.azp !== undefined && claims.azp !== env.clientId)) throw invalid();
      return { issuer: claims.iss, subject: claims.sub, email };
    },
  };
}
