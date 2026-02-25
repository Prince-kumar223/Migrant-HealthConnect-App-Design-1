import * as React from 'react';
import { createContext, useContext } from 'react';

export interface AuthUser {
    name?: string;
    role?: string;
    userType?: string;
    healthId?: string;
    phone?: string;
    dateOfBirth?: string;
    bloodGroup?: string;
    photo?: string;
    id?: string;
    _id?: string;
}

interface AuthContextValue {
    user: AuthUser | null;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextValue>({
    user: null,
    logout: () => { },
});

export function useAuth() {
    return useContext(AuthContext);
}
