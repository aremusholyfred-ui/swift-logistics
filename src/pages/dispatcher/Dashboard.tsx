import PortalLayout from '@/components/PortalLayout';
import { User, Shipment, Wallet } from '@/lib/types';
import { mockDb } from '@/lib/mock-db';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, CheckCircle, Truck, Wallet as WalletIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function DispatcherDashboard({ user }: { user: User }) {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [wallet, setWallet] = useState<Wallet | null>(null);

  useEffect(() => {
    const all = mockDb.getShipments();
    setShipments(all.filter(s => s.dispatcherId === user.id));
    
    const wallets = mockDb.getWallets();
    setWallet(wallets.find(w => w.userId === user.id) || null);
  }, [user.id]);

  const updateStatus = (id: string, status: 'in-transit' | 'delivered') => {
    mockDb.updateShipmentStatus(id, status);
    toast.success(`Shipment status updated to ${status}`);
    
    // Refresh data
    const all = mockDb.getShipments();
    setShipments(all.filter(s => s.dispatcherId === user.id));
    const wallets = mockDb.getWallets();
    setWallet(wallets.find(w => w.userId === user.id) || null);
  };

  const stats = [
    { name: 'Active Deliveries', value: shipments.filter(s => s.status === 'in-transit').length, icon: Truck, color: 'text-blue-500' },
    { name: 'Completed', value: shipments.filter(s => s.status === 'delivered').length, icon: CheckCircle, color: 'text-green-500' },
    { name: 'Earnings', value: `₦${(wallet?.balance || 0).toLocaleString()}`, icon: WalletIcon, color: 'text-primary' },
  ];

  const activeShipments = shipments.filter(s => s.status !== 'delivered');

  return (
    <PortalLayout user={user} title="Dispatcher Dashboard">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat) => (
          <Card key={stat.name} className="border-none shadow-md bg-card/50 backdrop-blur-md">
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
            <CardTitle>Active Deliveries</CardTitle>
          </CardHeader>
          <CardContent>
            {activeShipments.length === 0 ? (
              <div className="text-center py-12">
                <Truck className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                <p className="text-muted-foreground">No active deliveries. Check for available jobs!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {activeShipments.map((s) => (
                  <div key={s.id} className="flex flex-col p-6 rounded-2xl bg-muted/30 border gap-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                          <Package className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-bold text-lg">{s.parcelType}</p>
                          <p className="text-xs text-muted-foreground">ID: {s.id} • {s.weight}kg</p>
                        </div>
                      </div>
                      <Badge variant="secondary">{s.status}</Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-[10px] text-muted-foreground uppercase font-black">Pickup</p>
                        <p className="text-sm font-medium">{s.pickupLocation}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] text-muted-foreground uppercase font-black">Destination</p>
                        <p className="text-sm font-medium">{s.destination}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="text-left">
                        <p className="text-xs text-muted-foreground">Customer</p>
                        <p className="font-bold">{s.userName}</p>
                      </div>
                      <div className="flex gap-2">
                        {s.status === 'assigned' && (
                          <Button onClick={() => updateStatus(s.id, 'in-transit')} size="sm">Start Transit</Button>
                        )}
                        {s.status === 'in-transit' && (
                          <Button onClick={() => updateStatus(s.id, 'delivered')} size="sm" className="bg-green-600 hover:bg-green-700">Mark Delivered</Button>
                        )}
                      </div>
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
