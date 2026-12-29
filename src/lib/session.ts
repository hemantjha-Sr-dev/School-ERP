// Demo only: no password is verified. Real authentication comes with the backend.
const KEY = 'erp.user'
export const getUser = () => localStorage.getItem(KEY)
export const signIn = (name: string) => localStorage.setItem(KEY, name)
export const signOut = () => localStorage.removeItem(KEY)
