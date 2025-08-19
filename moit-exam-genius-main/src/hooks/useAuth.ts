import { useKeycloak } from '../main';

export const useAuth = () => {
  const { keycloak, authenticated, loading } = useKeycloak();

  return {
    isSignedIn: authenticated,
    user: keycloak.tokenParsed, // Keycloak stores user info in tokenParsed
    isLoading: loading,
  };
};