import PortalLayout from '@/components/PortalLayout';
import { User, Shipment } from '@/lib/types';
import { mockDb } from '@/lib/mock-db';
import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Box, MapPin, Search } from 'lucide-react';
import { toast } from 'sonner';

export default function AvailableJobs({ user }: { user: User }) {
  const [shipments, setShipments] = useState<Shipment[]>([]);

  useEffect(() => {
    const all = mockDb.getShipments();
    setShipments(all.filter(s => s.status === 'pending' && s.paid));
  }, []);

  const acceptJob = (id: string) => {
    mockDb.updateShipmentStatus(id, 'assigned', user.id, user.name);
    toast.success('Job accepted! Proceed to pickup location.');
    setShipments(shipments.filter(s => s.id !== id));
  };

  return (
    <PortalLayout user={user} title="Available Jobs">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {shipments.length === 0 ? (
          <div className="col-span-full text-center py-20 bg-card rounded-3xl border border-dashed">
            <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-20" />
            <h3 className="text-xl font-bold">No jobs available</h3>
            <p className="text-muted-foreground">Check back later for new delivery requests.</p>
          </div>
        ) : (
          shipments.map((s) => (
            <Card key={s.id} className="border-none shadow-md overflow-hidden bg-card/50 backdrop-blur-md hover:ring-2 hover:ring-primary/20 transition-all">
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Box className="h-5 w-5 text-primary" />
                    <span className="font-bold">{s.parcelType}</span>
                  </div>
                  <Badge variant="outline">{s.weight}kg</Badge>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">A</div>
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase font-black">Pickup</p>
                      <p className="text-sm font-medium">{s.pickupLocation}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">B</div>
                    <div>
                      <p className="text-[10px] text-muted-foreground uppercase font-black">Destination</p>
                      <p className="text-sm font-medium">{s.destination}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest font-black">Earnings</p>
                    <p className="text-2xl font-black text-primary">₦{(s.price * 0.8).toLocaleString()}</p>
                  </div>
                  <Button onClick={() => acceptJob(s.id)}>Accept Job</Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </PortalLayout>
  );
}
