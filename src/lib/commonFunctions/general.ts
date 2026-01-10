export const stable = <T>(v: T) => JSON.parse(JSON.stringify(v ?? {}))
