import PortalLayout from '@/components/PortalLayout';
import { User, Wallet, Transaction } from '@/lib/types';
import { mockDb } from '@/lib/mock-db';
import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Wallet as WalletIcon, ArrowDownCircle, ArrowUpCircle, Landmark } from 'lucide-react';
import { toast } from 'sonner';

export default function WalletPage({ user }: { user: User }) {
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [bankDetails, setBankDetails] = useState({
    bank: '',
    accountNumber: '',
    accountName: '',
  });

  useEffect(() => {
    const wallets = mockDb.getWallets();
    setWallet(wallets.find(w => w.userId === user.id) || null);
  }, [user.id]);

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(withdrawAmount);
    if (!amount || amount <= 0) {
      toast.error('Enter a valid amount');
      return;
    }

    if (amount > (wallet?.balance || 0)) {
      toast.error('Insufficient balance');
      return;
    }

    const success = mockDb.withdrawFunds(user.id, amount);
    if (success) {
      toast.success('Withdrawal request sent to bank!');
      setWithdrawAmount('');
      // Refresh wallet
      const wallets = mockDb.getWallets();
      setWallet(wallets.find(w => w.userId === user.id) || null);
    }
  };

  return (
    <PortalLayout user={user} title="My Wallet">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-primary text-primary-foreground border-none shadow-xl shadow-primary/20 overflow-hidden relative">
            <div className="absolute -right-8 -bottom-8 opacity-10">
              <WalletIcon className="h-48 w-48" />
            </div>
            <CardContent className="p-8">
              <p className="text-primary-foreground/70 font-medium mb-1">Available Balance</p>
              <h3 className="text-4xl font-black">₦{(wallet?.balance || 0).toLocaleString()}</h3>
              <div className="mt-8 pt-8 border-t border-primary-foreground/10 flex items-center justify-between text-xs font-bold uppercase tracking-widest">
                <span>SwiftLogistics Pay</span>
                <span>Verified</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Withdraw to Bank</CardTitle>
              <CardDescription>Withdraw your earnings to your local bank account.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleWithdraw} className="space-y-4">
                <div className="space-y-2">
                  <Label>Bank Name</Label>
                  <Input 
                    placeholder="e.g. Zenith Bank" 
                    value={bankDetails.bank} 
                    onChange={e => setBankDetails({...bankDetails, bank: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Account Number</Label>
                  <Input 
                    placeholder="0123456789" 
                    value={bankDetails.accountNumber} 
                    onChange={e => setBankDetails({...bankDetails, accountNumber: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Account Name</Label>
                  <Input 
                    placeholder="John Doe" 
                    value={bankDetails.accountName} 
                    onChange={e => setBankDetails({...bankDetails, accountName: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Amount to Withdraw</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 font-bold">₦</span>
                    <Input 
                      type="number" 
                      className="pl-8" 
                      placeholder="0.00" 
                      value={withdrawAmount}
                      onChange={e => setWithdrawAmount(e.target.value)}
                      required 
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full gap-2">
                  <Landmark className="h-4 w-4" /> Withdraw Funds
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="border-none shadow-md h-full">
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              {(!wallet?.transactions || wallet.transactions.length === 0) ? (
                <div className="text-center py-20 opacity-20">
                  <WalletIcon className="h-16 w-16 mx-auto mb-4" />
                  <p>No transactions yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {[...wallet.transactions].reverse().map((t) => (
                    <div key={t.id} className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border">
                      <div className="flex items-center gap-4">
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                          t.type === 'earning' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                        }`}>
                          {t.type === 'earning' ? <ArrowUpCircle className="h-5 w-5" /> : <ArrowDownCircle className="h-5 w-5" />}
                        </div>
                        <div>
                          <p className="font-bold">{t.type === 'earning' ? 'Delivery Earning' : 'Bank Withdrawal'}</p>
                          <p className="text-xs text-muted-foreground">{new Date(t.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-black ${t.type === 'earning' ? 'text-green-600' : 'text-red-600'}`}>
                          {t.type === 'earning' ? '+' : '-'}₦{t.amount.toLocaleString()}
                        </p>
                        <Badge variant="outline" className="text-[10px] uppercase">{t.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </PortalLayout>
  );
}
