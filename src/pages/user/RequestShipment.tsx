import PortalLayout from '@/components/PortalLayout';
import { User, Shipment } from '@/lib/types';
import { mockDb } from '@/lib/mock-db';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Package, MapPin, Weight, CreditCard } from 'lucide-react';

export default function RequestShipment({ user }: { user: User }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    parcelType: '',
    weight: '',
    pickup: '',
    destination: '',
  });

  const price = (Number(formData.weight) || 0) * 500 + 1500;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Paystack Mock Logic
    toast.info('Opening Paystack Secure Checkout...', { duration: 2000 });
    
    setTimeout(() => {
      const confirmed = window.confirm(`Proceed with payment of ₦${price.toLocaleString()} via Paystack?`);
      
      if (confirmed) {
        const newShipment: Shipment = {
          id: Math.random().toString(36).substr(2, 9),
          userId: user.id,
          userName: user.name,
          parcelType: formData.parcelType,
          weight: Number(formData.weight),
          pickupLocation: formData.pickup,
          destination: formData.destination,
          price: price,
          status: 'pending',
          paid: true,
          createdAt: new Date().toISOString()
        };

        mockDb.addShipment(newShipment);
        toast.success('Shipment requested and paid successfully!');
        navigate('/user/dashboard');
      } else {
        toast.error('Payment cancelled');
      }
    }, 2000);
  };

  return (
    <PortalLayout user={user} title="Request Shipment">
      <div className="max-w-2xl mx-auto">
        <Card className="border-none shadow-xl bg-card/50 backdrop-blur-md overflow-hidden">
          <div className="h-2 bg-primary w-full" />
          <CardHeader>
            <CardTitle>Parcel Details</CardTitle>
            <CardDescription>Tell us what you're shipping and where it's going.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-primary" /> Parcel Type
                  </Label>
                  <Input 
                    placeholder="e.g. Electronics, Clothing" 
                    value={formData.parcelType}
                    onChange={e => setFormData({...formData, parcelType: e.target.value})}
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Weight className="h-4 w-4 text-primary" /> Weight (kg)
                  </Label>
                  <Input 
                    type="number" 
                    placeholder="0.5" 
                    value={formData.weight}
                    onChange={e => setFormData({...formData, weight: e.target.value})}
                    required 
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" /> Pickup Location
                  </Label>
                  <Input 
                    placeholder="Full Address" 
                    value={formData.pickup}
                    onChange={e => setFormData({...formData, pickup: e.target.value})}
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-green-500" /> Destination
                  </Label>
                  <Input 
                    placeholder="Full Address" 
                    value={formData.destination}
                    onChange={e => setFormData({...formData, destination: e.target.value})}
                    required 
                  />
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Estimated Cost</p>
                  <p className="text-3xl font-black text-primary">₦{price.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-bold">Payment via</p>
                  <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border shadow-sm">
                    <span className="font-bold text-slate-800 italic">paystack</span>
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-full h-14 text-lg rounded-xl gap-2 shadow-lg shadow-primary/20">
                <CreditCard className="h-5 w-5" /> Pay and Book Shipment
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </PortalLayout>
  );
}
