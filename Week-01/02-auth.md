# Auth: API keys, OAuth2, SSO

## Two questions, kept separate

- **Authentication (authn)**: who are you?
- **Authorization (authz)**: what are you allowed to do?

401 means authn failed. 403 means authn succeeded but authz failed.

## API keys

A long random string the client sends on every request, usually as `Authorization: Bearer <key>` or `X-API-Key: <key>`.

- Identifies an **application or account**, not a person.
- Simple, good for server-to-server calls.
- Weak points: if leaked it works until revoked, and it is often over-privileged.

Handling rules:

- Keep keys in environment variables or a secrets manager. Never in source code, git, front-end code, or logs.
- On the server, store only a hash of each key, like a password.
- Compare in constant time; support rotation and revocation; scope keys to minimum permissions.

## OAuth2

OAuth2 is about **delegated authorization**: a user lets app A access their data in service B without giving A their password.

Roles: **resource owner** (user), **client** (the app), **authorization server** (issues tokens), **resource server** (the API).

Authorization Code flow with PKCE, the standard for apps with a user:

```mermaid
sequenceDiagram
    participant U as User
    participant C as Client app
    participant A as Auth server
    participant R as Resource API
    C->>A: Redirect user to /authorize (scopes, PKCE challenge)
    U->>A: Log in and approve scopes
    A->>C: Redirect back with one-time code
    C->>A: Exchange code (+ PKCE verifier) for tokens
    A->>C: Access token (short-lived) + refresh token
    C->>R: Request with Authorization: Bearer access_token
    R->>C: Data
```

Key terms:

- **Scopes**: the permissions requested, e.g. `tickets:read`.
- **Access token**: short-lived (minutes). Sent to the API.
- **Refresh token**: long-lived, exchanged for new access tokens. Kept secret and stored securely.
- **Client credentials flow**: no user, the app authenticates as itself. Common for service-to-service work.

Short-lived access tokens limit the damage of a leak. The refresh token is only ever sent to the auth server, so it is exposed far less often.

## SSO (single sign-on)

One login at a central **identity provider (IdP)**, such as Okta, Entra ID or Google, gives access to many apps. Two protocols:

- **SAML**: older, XML, common in enterprises.
- **OpenID Connect (OIDC)**: a thin identity layer on top of OAuth2. Adds an **ID token** (a JWT saying who the user is).

OAuth2 alone says what an app may do; OIDC adds who the user is. Enterprise customers almost always require SSO, so FDEs meet it constantly.

## JWTs in one paragraph

A JWT is three base64 parts: header, claims (`sub`, `exp`, `scope`), signature. The API verifies the signature and expiry without calling the auth server. Claims are encoded, not encrypted, so never put secrets in them.

## Comparison

| | API key | OAuth2 token | SSO (OIDC/SAML) |
|---|---|---|---|
| Identifies | App or account | App acting for a user, with scopes | A person, across many apps |
| Lifetime | Long, until revoked | Short, with refresh | Session-based |
| Typical use | Server-to-server | Third-party access to user data | Employee login to company apps |
| Main risk | Leak and over-privilege | Token theft, bad redirect handling | IdP misconfiguration |

## Self-test

1. A valid user hits an admin-only endpoint. 401 or 403?
2. Why must an SPA or mobile app use PKCE rather than a client secret?
3. Your customer says "we need SSO." What are the first two questions you ask?

<details>
<summary>Answers</summary>

1. 403. They are authenticated but not authorized.
2. Public clients cannot keep a secret; anything shipped in the app can be extracted. PKCE proves the app that started the flow is the one finishing it, without a stored secret.
3. Which IdP and protocol (SAML or OIDC), and whether they need automatic user provisioning and deprovisioning (e.g. SCIM) or just login. Also who administers the IdP on their side.

</details>
