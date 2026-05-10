'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ApolloClient, InMemoryCache, createHttpLink, ApolloProvider } from '@apollo/client';
import { setContext } from '@apollo/client/link/set-context';

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  businessName?: string;
  phone?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (input: any) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  login: async () => false,
  register: async () => false,
  logout: () => {},
  loading: true,
});

export const useAuth = () => useContext(AuthContext);

function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('hvaflip_token');
    const storedUser = localStorage.getItem('hvaflip_user');
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const res = await fetch('/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `mutation { login(email: "${email}", password: "${password}") { accessToken user { id email name role businessName phone } } }`,
        }),
      });
      const data = await res.json();
      if (data.data?.login) {
        const { accessToken, user: userData } = data.data.login;
        setToken(accessToken);
        setUser(userData);
        localStorage.setItem('hvaflip_token', accessToken);
        localStorage.setItem('hvaflip_user', JSON.stringify(userData));
        return true;
      }
      return false;
    } catch (e) {
      console.error('Login error:', e);
      return false;
    }
  };

  const register = async (input: any): Promise<boolean> => {
    try {
      const res = await fetch('/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `mutation { register(input: { email: "${input.email}", password: "${input.password}", name: "${input.name}", role: ${input.role}, businessName: "${input.businessName || ''}", phone: "${input.phone || ''}" }) { accessToken user { id email name role } } }`,
        }),
      });
      const data = await res.json();
      if (data.data?.register) {
        const { accessToken, user: userData } = data.data.register;
        setToken(accessToken);
        setUser(userData);
        localStorage.setItem('hvaflip_token', accessToken);
        localStorage.setItem('hvaflip_user', JSON.stringify(userData));
        return true;
      }
      return false;
    } catch (e) {
      console.error('Register error:', e);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('hvaflip_token');
    localStorage.removeItem('hvaflip_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

const httpLink = createHttpLink({ uri: '/graphql' });

const authLink = setContext((_, { headers }) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('hvaflip_token') : '';
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
    },
  };
});

export function ApolloWrapper({ children }: { children: ReactNode }) {
  const [client, setClient] = useState<ApolloClient<any> | null>(null);

  useEffect(() => {
    setClient(new ApolloClient({
      link: authLink.concat(httpLink),
      cache: new InMemoryCache(),
    }));
  }, []);

  if (!client) return <div>Loading...</div>;
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}

export { AuthProvider, ApolloWrapper };