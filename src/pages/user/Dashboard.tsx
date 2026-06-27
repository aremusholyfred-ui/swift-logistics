import PortalLayout from '@/components/PortalLayout';
import { User, Shipment } from '@/lib/types';
import { mockDb } from '@/lib/mock-db';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, Clock, CheckCircle, Truck, Box } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';

export default function UserDashboard({ user }: { user: User }) {
  const [shipments, setShipments] = useState<Shipment[]>([]);

  useEffect(() => {
    const all = mockDb.getShipments();
    setShipments(all.filter(s => s.userId === user.id));
  }, [user.id]);

  const stats = [
    { name: 'Total Shipments', value: shipments.length, icon: Package, color: 'text-blue-500' },
    { name: 'In Transit', value: shipments.filter(s => s.status === 'in-transit').length, icon: Truck, color: 'text-amber-500' },
    { name: 'Delivered', value: shipments.filter(s => s.status === 'delivered').length, icon: CheckCircle, color: 'text-green-500' },
    { name: 'Pending', value: shipments.filter(s => s.status === 'pending').length, icon: Clock, color: 'text-slate-500' },
  ];

  return (
    <PortalLayout user={user} title="Dashboard">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Card key={stat.name} className="overflow-hidden border-none shadow-md bg-card/50 backdrop-blur-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.name}</p>
                  <h3 className="text-3xl font-black mt-1">{stat.value}</h3>
                </div>
                <div className={`h-12 w-12 rounded-2xl bg-muted/50 flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8">
        <Card className="border-none shadow-md bg-card/50 backdrop-blur-md">
          <CardHeader>
            <CardTitle>Recent Shipments</CardTitle>
          </CardHeader>
          <CardContent>
            {shipments.length === 0 ? (
              <div className="text-center py-12">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                <p className="text-muted-foreground">No shipments yet. Start by requesting one!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {shipments.slice(0, 5).map((s) => (
                  <div key={s.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-xl bg-muted/30 border gap-4">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                        <Box className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-bold">{s.parcelType}</p>
                        <p className="text-xs text-muted-foreground">{s.pickupLocation} → {s.destination}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 justify-between md:justify-end">
                      <div className="text-right">
                        <p className="font-black text-primary">₦{s.price.toLocaleString()}</p>
                        <p className="text-[10px] text-muted-foreground uppercase">{new Date(s.createdAt).toLocaleDateString()}</p>
                      </div>
                      <Badge variant={
                        s.status === 'delivered' ? 'default' : 
                        s.status === 'in-transit' ? 'secondary' : 
                        'outline'
                      }>
                        {s.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </PortalLayout>
  );
}
