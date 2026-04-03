import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';

// Placeholder for now, will be updated once Firebase is set up
export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mocking auth for now
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return { user, loading };
};
