import PortalLayout from '@/components/PortalLayout';
import { User, Shipment } from '@/lib/types';
import { mockDb } from '@/lib/mock-db';
import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Box, MapPin, Calendar, Truck } from 'lucide-react';

export default function ShipmentHistory({ user }: { user: User }) {
  const [shipments, setShipments] = useState<Shipment[]>([]);

  useEffect(() => {
    const all = mockDb.getShipments();
    setShipments(all.filter(s => s.userId === user.id).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  }, [user.id]);

  return (
    <PortalLayout user={user} title="Shipment History">
      <div className="space-y-4">
        {shipments.length === 0 ? (
          <div className="text-center py-20 bg-card rounded-3xl border border-dashed">
            <Box className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-20" />
            <h3 className="text-xl font-bold">No history found</h3>
            <p className="text-muted-foreground">Your shipping journey starts here!</p>
          </div>
        ) : (
          shipments.map((s) => (
            <Card key={s.id} className="border-none shadow-md overflow-hidden bg-card/50 backdrop-blur-md">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                  <div className="p-6 md:w-2/3 space-y-4 border-b md:border-b-0 md:border-r">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Box className="h-5 w-5 text-primary" />
                        <span className="font-bold text-lg">{s.parcelType}</span>
                      </div>
                      <Badge variant={s.status === 'delivered' ? 'default' : 'secondary'}>
                        {s.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Pickup</p>
                          <p className="font-medium">{s.pickupLocation}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Destination</p>
                          <p className="font-medium">{s.destination}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6 md:w-1/3 bg-muted/20 flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {new Date(s.createdAt).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Truck className="h-3 w-3" />
                        ID: {s.id}
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Total Paid</p>
                      <p className="text-3xl font-black text-primary">₦{s.price.toLocaleString()}</p>
                    </div>
                    
                    {s.dispatcherName && (
                      <div className="flex items-center gap-2 p-2 rounded-lg bg-background border text-xs">
                        <span className="text-muted-foreground">Dispatcher:</span>
                        <span className="font-bold">{s.dispatcherName}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </PortalLayout>
  );
}
