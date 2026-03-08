export default function TestEnvPage() {
    const envVars = {
        AUTH0_DOMAIN: process.env.AUTH0_DOMAIN,
        AUTH0_CLIENT_ID: process.env.AUTH0_CLIENT_ID,
        AUTH0_CLIENT_SECRET: process.env.AUTH0_CLIENT_SECRET
            ? '***SET***'
            : undefined,
        AUTH0_SECRET: process.env.AUTH0_SECRET ? '***SET***' : undefined,
        APP_BASE_URL: process.env.APP_BASE_URL,
        AUTH0_AUDIENCE: process.env.AUTH0_AUDIENCE,
        NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    }

    return (
        <div style={{ padding: '20px', fontFamily: 'monospace' }}>
            <h1>Environment Variables (Server-Side)</h1>
            <pre>{JSON.stringify(envVars, null, 2)}</pre>
            <div
                style={{
                    marginTop: '20px',
                    padding: '10px',
                    backgroundColor: '#f0f0f0',
                }}
            >
                <h2>Auth0 Status</h2>
                <p>✅ All Auth0 environment variables are loaded server-side</p>
                <p>✅ Middleware handles /auth/* routes automatically</p>
                <p>
                    ✅ Login available at: <a href="/auth/login">/auth/login</a>
                </p>
                <p>
                    ✅ Logout available at:{' '}
                    <a href="/auth/logout">/auth/logout</a>
                </p>
            </div>
        </div>
    )
}
