import { useState } from 'react';
import { useAuth, AuthProvider } from '@/hooks/useAuth';
import { useCustomers, useCreateCustomer, useUpdateCustomer, Customer } from '@/hooks/useCustomers';
import { CustomerFormData } from '@/lib/validators';
import { Layout } from '@/components/layout';
import { CustomerForm } from '@/components/admin/CustomerForm';
import { CustomerList } from '@/components/admin/CustomerList';
import { LoginForm } from '@/components/auth/LoginForm';
import { SignupForm } from '@/components/auth/SignupForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Plus, LogOut, Shield } from 'lucide-react';

const AdminContent = () => {
  const { user, loading, signOut, isStaffOrAdmin } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [showForm, setShowForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const { data: customers = [], isLoading: customersLoading } = useCustomers();
  const createCustomer = useCreateCustomer();
  const updateCustomer = useUpdateCustomer();

  const handleSubmit = (data: CustomerFormData) => {
    if (editingCustomer) {
      updateCustomer.mutate(
        { id: editingCustomer.id, customer: data },
        {
          onSuccess: () => {
            setShowForm(false);
            setEditingCustomer(null);
          },
        }
      );
    } else {
      createCustomer.mutate(data, {
        onSuccess: () => {
          setShowForm(false);
        },
      });
    }
  };

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingCustomer(null);
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </Layout>
    );
  }

  if (!user) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center py-12 px-4">
          <Card className="w-full max-w-md">
            <CardContent className="pt-6">
              {authMode === 'login' ? (
                <LoginForm onToggleMode={() => setAuthMode('signup')} />
              ) : (
                <SignupForm onToggleMode={() => setAuthMode('login')} />
              )}
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  if (!isStaffOrAdmin) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center py-12 px-4">
          <Card className="w-full max-w-md text-center">
            <CardContent className="pt-6 space-y-4">
              <Shield className="h-16 w-16 mx-auto text-muted-foreground" />
              <h2 className="text-2xl font-bold">Access Denied</h2>
              <p className="text-muted-foreground">
                You don't have permission to access the admin panel. Contact an administrator to get staff or admin access.
              </p>
              <Button onClick={signOut} variant="outline">
                Sign Out
              </Button>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-background py-8 px-4">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold text-foreground">Customer Management</h1>
                <p className="text-sm text-muted-foreground">
                  Manage your customers and their information
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">{user.email}</span>
              <Button variant="outline" size="sm" onClick={signOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>

          {/* Main Content */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>
                {showForm
                  ? editingCustomer
                    ? 'Edit Customer'
                    : 'Add New Customer'
                  : 'All Customers'}
              </CardTitle>
              {!showForm && (
                <Button onClick={() => setShowForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Customer
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {showForm ? (
                <CustomerForm
                  customer={editingCustomer}
                  onSubmit={handleSubmit}
                  onCancel={handleCancel}
                  isLoading={createCustomer.isPending || updateCustomer.isPending}
                />
              ) : customersLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : (
                <CustomerList customers={customers} onEdit={handleEdit} />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

const Admin = () => {
  return (
    <AuthProvider>
      <AdminContent />
    </AuthProvider>
  );
};

export default Admin;
