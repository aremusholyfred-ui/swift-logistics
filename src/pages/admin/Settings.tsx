import PortalLayout from '@/components/PortalLayout';
import { User } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { Save, Shield, Bell, Globe, Database } from 'lucide-react';

export default function AdminSettings({ user }: { user: User }) {
  const handleSave = () => {
    toast.success('System configurations saved successfully');
  };

  return (
    <PortalLayout user={user} title="System Configuration">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <Card className="border-none shadow-md bg-card/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" /> Security Settings
              </CardTitle>
              <CardDescription>Manage platform security and access controls.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Two-Factor Authentication</Label>
                  <p className="text-sm text-muted-foreground">Require 2FA for all administrator accounts.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>New Dispatcher Approval</Label>
                  <p className="text-sm text-muted-foreground">Manually verify all new dispatcher profiles.</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-card/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" /> Notification Settings
              </CardTitle>
              <CardDescription>Configure system-wide alert thresholds.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Shipment Delay Alert (Hours)</Label>
                <Input type="number" defaultValue="24" />
              </div>
              <div className="space-y-2">
                <Label>Admin Email for Escalations</Label>
                <Input defaultValue="ops@logistics.com" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="border-none shadow-md bg-card/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-primary" /> Regional Settings
              </CardTitle>
              <CardDescription>Set base pricing and operational currency.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Base Delivery Fee (₦)</Label>
                <Input type="number" defaultValue="1500" />
              </div>
              <div className="space-y-2">
                <Label>Price per KG (₦)</Label>
                <Input type="number" defaultValue="500" />
              </div>
              <div className="space-y-2">
                <Label>Platform Commission (%)</Label>
                <Input type="number" defaultValue="20" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-card/50 backdrop-blur-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5 text-primary" /> Maintenance
              </CardTitle>
              <CardDescription>System health and data management.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Database className="h-4 w-4" /> Export System Audit Logs
              </Button>
              <Button variant="destructive" className="w-full justify-start gap-2">
                <Database className="h-4 w-4" /> Clear Temporary Cache
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <Button size="lg" className="gap-2 px-8" onClick={handleSave}>
          <Save className="h-4 w-4" /> Save Configuration
        </Button>
      </div>
    </PortalLayout>
  );
}
