export default class CancelToken {
    private controller: AbortController
    public signal: AbortSignal
    public reason?: string

    constructor() {
        this.controller = new AbortController()
        this.signal = this.controller.signal
    }

    /**
     * Cancel the request with an optional reason
     */
    cancel(reason?: string): void {
        this.reason = reason || 'Request cancelled'
        this.controller.abort()
    }

    /**
     * Check if the request was cancelled
     */
    get isCancelled(): boolean {
        return this.signal.aborted
    }

    /**
     * Create a new cancel token
     */
    static source(): { token: CancelToken; cancel: (reason?: string) => void } {
        const token = new CancelToken()
        return {
            token,
            cancel: (reason?: string) => token.cancel(reason),
        }
    }
}
