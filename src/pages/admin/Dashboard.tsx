import PortalLayout from '@/components/PortalLayout';
import { User, Shipment } from '@/lib/types';
import { mockDb } from '@/lib/mock-db';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Truck, Package, TrendingUp, BarChart3 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

export default function AdminDashboard({ user }: { user: User }) {
  const [users, setUsers] = useState<User[]>([]);
  const [shipments, setShipments] = useState<Shipment[]>([]);

  useEffect(() => {
    setUsers(mockDb.getUsers());
    setShipments(mockDb.getShipments());
  }, []);

  const stats = [
    { name: 'Total Users', value: users.length, icon: Users, color: 'text-blue-500' },
    { name: 'Total Shipments', value: shipments.length, icon: Package, color: 'text-amber-500' },
    { name: 'Active Deliveries', value: shipments.filter(s => s.status === 'in-transit').length, icon: Truck, color: 'text-green-500' },
    { name: 'Total Revenue', value: `₦${shipments.reduce((acc, s) => acc + s.price, 0).toLocaleString()}`, icon: TrendingUp, color: 'text-primary' },
  ];

  const chartData = [
    { name: 'Pending', value: shipments.filter(s => s.status === 'pending').length, color: '#94a3b8' },
    { name: 'Assigned', value: shipments.filter(s => s.status === 'assigned').length, color: '#3b82f6' },
    { name: 'Transit', value: shipments.filter(s => s.status === 'in-transit').length, color: '#f59e0b' },
    { name: 'Delivered', value: shipments.filter(s => s.status === 'delivered').length, color: '#10b981' },
  ];

  return (
    <PortalLayout user={user} title="System Overview">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Card key={stat.name} className="border-none shadow-md bg-card/50 backdrop-blur-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.name}</p>
                  <h3 className="text-2xl font-black mt-1">{stat.value}</h3>
                </div>
                <div className={`h-12 w-12 rounded-2xl bg-muted/50 flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-md bg-card/50 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" /> Shipment Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-card/50 backdrop-blur-md">
          <CardHeader>
            <CardTitle>Platform Distribution</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-blue-500" />
                <span className="font-bold">Customers</span>
              </div>
              <span className="font-black text-xl">{users.filter(u => u.role === 'user').length}</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-amber-500" />
                <span className="font-bold">Dispatchers</span>
              </div>
              <span className="font-black text-xl">{users.filter(u => u.role === 'dispatcher').length}</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20">
              <div className="flex items-center gap-3">
                <Package className="h-5 w-5 text-purple-500" />
                <span className="font-bold">Total Parcels</span>
              </div>
              <span className="font-black text-xl">{shipments.length}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </PortalLayout>
  );
}
