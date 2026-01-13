import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { MemberAuthForm } from '@/components/auth/MemberAuthForm';
import { MemberAuthProvider, useMemberAuth } from '@/hooks/useMemberAuth';
import { Card, CardContent } from '@/components/ui/card';

const LoginContent = () => {
  const navigate = useNavigate();
  const { user, loading } = useMemberAuth();

  useEffect(() => {
    if (!loading && user) {
      navigate('/dashboard');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-md border-border/50 bg-card/50 backdrop-blur">
          <CardContent className="pt-8 pb-8">
            <MemberAuthForm onSuccess={() => navigate('/dashboard')} />
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

const Login = () => {
  return (
    <MemberAuthProvider>
      <LoginContent />
    </MemberAuthProvider>
  );
};

export default Login;
