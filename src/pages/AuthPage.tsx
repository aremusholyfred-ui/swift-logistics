import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Package, Truck, UserCircle, Key } from 'lucide-react';
import { mockDb } from '@/lib/mock-db';
import { User, UserRole } from '@/lib/types';
import { toast } from 'sonner';

export default function AuthPage({ onAuth }: { onAuth: (user: User) => void }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('user');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const users = mockDb.getUsers();
    const user = users.find(u => u.email === email);
    
    // In a real app, verify password
    if (user) {
      mockDb.setCurrentUser(user);
      onAuth(user);
      toast.success(`Welcome back, ${user.name}!`);
      navigate(`/${user.role}/dashboard`);
    } else {
      toast.error('Invalid credentials');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !name) {
      toast.error('Please fill in all fields');
      return;
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      role,
      avatar: role === 'user' 
        ? 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/d9664b8a-8272-45c9-be55-bc2f796cb346/user-avatar-b5b10837-1782571306012.webp'
        : 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/d9664b8a-8272-45c9-be55-bc2f796cb346/dispatcher-avatar-942f8a71-1782571305376.webp'
    };

    mockDb.addUser(newUser);
    mockDb.setCurrentUser(newUser);
    onAuth(newUser);
    toast.success('Account created successfully!');
    navigate(`/${newUser.role}/dashboard`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-2 font-bold text-3xl mb-8 tracking-tighter" onClick={() => navigate('/')}>
          <Package className="text-primary h-8 w-8" />
          <span>SwiftLogistics</span>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="register">Register</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <Card>
              <form onSubmit={handleLogin}>
                <CardHeader>
                  <CardTitle>Sign In</CardTitle>
                  <CardDescription>Enter your email and password to access your account.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@logistics.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full">Sign In</Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
          
          <TabsContent value="register">
            <Card>
              <form onSubmit={handleRegister}>
                <CardHeader>
                  <CardTitle>Create Account</CardTitle>
                  <CardDescription>Join our network as a user or dispatcher.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Join as</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <Button 
                        type="button" 
                        variant={role === 'user' ? 'default' : 'outline'}
                        className="gap-2"
                        onClick={() => setRole('user')}
                      >
                        <UserCircle className="h-4 w-4" /> User
                      </Button>
                      <Button 
                        type="button" 
                        variant={role === 'dispatcher' ? 'default' : 'outline'}
                        className="gap-2"
                        onClick={() => setRole('dispatcher')}
                      >
                        <Truck className="h-4 w-4" /> Dispatcher
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-name">Full Name</Label>
                    <Input id="reg-name" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-email">Email</Label>
                    <Input id="reg-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="john@example.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-password">Password</Label>
                    <Input id="reg-password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full">Create Account</Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
