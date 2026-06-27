import PortalLayout from '@/components/PortalLayout';
import { User, Shipment } from '@/lib/types';
import { mockDb } from '@/lib/mock-db';
import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Box, ArrowRight } from 'lucide-react';

export default function AdminShipments({ user }: { user: User }) {
  const [shipments, setShipments] = useState<Shipment[]>([]);

  useEffect(() => {
    setShipments(mockDb.getShipments().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
  }, []);

  return (
    <PortalLayout user={user} title="All Shipments">
      <Card className="border-none shadow-md overflow-hidden bg-card/50 backdrop-blur-md">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="font-black uppercase text-[10px] tracking-widest">Shipment</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest">Route</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest">Customer</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest">Dispatcher</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest">Status</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-widest text-right">Value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shipments.map((s) => (
                <TableRow key={s.id} className="hover:bg-muted/30 transition-colors">
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Box className="h-4 w-4 text-primary" />
                      <div>
                        <p className="font-bold text-sm leading-tight">{s.parcelType}</p>
                        <p className="text-[10px] text-muted-foreground">ID: {s.id}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-xs font-medium">
                      <span className="truncate max-w-[100px]">{s.pickupLocation}</span>
                      <ArrowRight className="h-3 w-3 text-muted-foreground shrink-0" />
                      <span className="truncate max-w-[100px]">{s.destination}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-xs">{s.userName}</TableCell>
                  <TableCell className="font-medium text-xs">{s.dispatcherName || '-'}</TableCell>
                  <TableCell>
                    <Badge variant={s.status === 'delivered' ? 'default' : s.status === 'in-transit' ? 'secondary' : 'outline'} className="text-[10px]">
                      {s.status.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-black text-primary">
                    ₦{s.price.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
              {shipments.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                    No shipments found in the system.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </PortalLayout>
  );
}
