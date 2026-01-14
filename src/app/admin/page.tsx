
'use client';

import { useCollection } from '@/firebase/firestore/use-collection';
import { collection, query, orderBy } from 'firebase/firestore';
import { useFirestore, useMemoFirebase } from '@/firebase/provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { toBengaliDigits } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuthContext } from './layout';
import { LogOut } from 'lucide-react';

type Participant = {
  id: string;
  name: string;
  mobile: string;
  registrationDate: string;
  shareCount: number;
  couponCode: string;
  invalidated?: boolean;
};

export default function AdminPage() {
  const firestore = useFirestore();
  const { logout } = useAuthContext();
  const participantsCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'participants'), orderBy('registrationDate', 'desc'));
   }, [firestore]);
  
  const { data: participants, isLoading } = useCollection<Participant>(participantsCollection);

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('bn-BD', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-center text-3xl font-bold">অ্যাডমিন প্যানেল</h1>
            <Button onClick={logout} variant="destructive">
                <LogOut className="mr-2 h-4 w-4" /> লগ আউট
            </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>অংশগ্রহণকারীদের তালিকা</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-center">ডেটা লোড হচ্ছে...</p>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>নাম</TableHead>
                      <TableHead>মোবাইল নম্বর</TableHead>
                      <TableHead className="hidden md:table-cell">রেজিস্ট্রেশনের সময়</TableHead>
                      <TableHead className="text-center">শেয়ার সংখ্যা</TableHead>
                      <TableHead className="text-center hidden md:table-cell">স্ট্যাটাস</TableHead>
                      <TableHead className="hidden sm:table-cell">কুপন কোড</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {participants && participants.length > 0 ? (
                      participants.map((p) => (
                        <TableRow key={p.id}>
                          <TableCell className="font-medium">{p.name}</TableCell>
                          <TableCell>{toBengaliDigits(Number(p.mobile))}</TableCell>
                          <TableCell className="hidden md:table-cell">{formatDate(p.registrationDate)}</TableCell>
                          <TableCell className="text-center font-bold">{toBengaliDigits(p.shareCount)}</TableCell>
                          <TableCell className="text-center hidden md:table-cell">
                            <Badge variant={p.invalidated ? 'destructive' : 'default'}>
                              {p.invalidated ? 'বাতিল' : 'সক্রিয়'}
                            </Badge>
                          </TableCell>
                          <TableCell className="font-mono hidden sm:table-cell">{p.couponCode}</TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center">
                          কোনো অংশগ্রহণকারী পাওয়া যায়নি।
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
