import { useState, useEffect } from 'react';
import { useAuth } from 'react-oidc-context';

interface UserRoles {
  roles: string[];
  isAdmin: boolean;
  isDocent: boolean;
  loading: boolean;
  givenName: string;
  name: string;
}

export const useUserRoles = (): UserRoles => {
  const auth = useAuth();
  const [roles, setRoles] = useState<string[]>([]);
  const [givenName, setGivenName] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserInfo = async () => {
      if (!auth.isAuthenticated || !auth.user) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch('https://localhost:5001/connect/userinfo', {
          headers: {
            'Authorization': `Bearer ${auth.user.access_token}`
          }
        });

        if (response.ok) {
          const userInfo = await response.json();
          console.log('UserInfo response:', userInfo);
          
          // Get role data
          const roleData = userInfo.role;
          const userRoles = Array.isArray(roleData) ? roleData : roleData ? [roleData] : [];
          setRoles(userRoles);
          
          // Get user name information
          setGivenName(userInfo.given_name || '');
          setName(userInfo.name || '');
        }
      } catch (error) {
        console.error('Error fetching user info:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserInfo();
  }, [auth.isAuthenticated, auth.user]);

  return {
    roles,
    isAdmin: roles.includes('Admin'),
    isDocent: roles.includes('Docent'),
    loading,
    givenName,
    name
  };
};