import {type ReactNode, useEffect, useState} from "react"
import Keycloak from "keycloak-js"
import type {Role, User} from "../model/User.ts"
import {addAccessTokenToAuthHeader, removeAccessTokenFromAuthHeader} from "../services/auth.ts"
import {SecurityContext} from "./SecurityContext.ts"

const keycloakConfig = {
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID,
}

const keycloak: Keycloak = new Keycloak(keycloakConfig)
// A Keycloak instance can only be initialised once, and StrictMode runs every effect twice in development.
// This flag works because the provider sits at the root of the app and is never really remounted.
let isInitCalled = false

const login = () => keycloak.login()
const logout = () => keycloak.logout()

export function SecurityContextProvider({children}: { children: ReactNode }) {
    const [loggedInUser, setLoggedInUser] = useState<User>()
    const [isInitialised, setIsInitialised] = useState(false)

    useEffect(() => {
        function updateUserFromToken() {
            addAccessTokenToAuthHeader(keycloak.token)
            setLoggedInUser({
                name: keycloak.idTokenParsed?.given_name ?? "",
                roles: keycloak.tokenParsed?.realm_access?.roles ?? [],
            })
        }

        function clearUser() {
            removeAccessTokenFromAuthHeader()
            setLoggedInUser(undefined)
        }

        keycloak.onAuthSuccess = updateUserFromToken
        keycloak.onAuthRefreshSuccess = updateUserFromToken
        keycloak.onAuthLogout = clearUser
        keycloak.onAuthError = clearUser
        // The access token lives 5 minutes: the refresh token gets a new one, without a redirect
        keycloak.onTokenExpired = () => {
            keycloak.updateToken().catch(clearUser)
        }

        if (isInitCalled) {
            return
        }
        isInitCalled = true
        keycloak.init({onLoad: "check-sso", pkceMethod: "S256"})
            .catch(clearUser)
            // Also when init fails (Keycloak unreachable): otherwise the route guard waits forever
            .finally(() => setIsInitialised(true))
    }, [])

    return (
        <SecurityContext.Provider value={{
            isInitialised,
            isAuthenticated: loggedInUser !== undefined,
            loggedInUser,
            hasRole: (role: Role) => loggedInUser?.roles.includes(role) ?? false,
            login,
            logout,
        }}>
            {children}
        </SecurityContext.Provider>
    )
}
