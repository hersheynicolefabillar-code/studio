'use client';

import { useMemo, useState } from 'react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, Timestamp } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { Users, List, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface Visit {
  id: string;
  fullName: string;
  email: string;
  purposeOfVisit: string;
  college: string;
  course: string;
  timestamp: Timestamp;
}

export default function AdminPage() {
  const { user, isUserLoading: authLoading } = useUser();
  const firestore = useFirestore();
  const [searchTerm, setSearchTerm] = useState('');

  const visitsQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(collection(firestore, 'visits'), orderBy('timestamp', 'desc'));
  }, [user, firestore]);

  const { data: visits, isLoading: visitsLoading, error } = useCollection<Visit>(visitsQuery);
  
  const loading = authLoading || visitsLoading;

  const filteredVisits = useMemo(() => {
    if (!visits) return [];
    return visits.filter(visit =>
      visit.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (visit.fullName && visit.fullName.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [visits, searchTerm]);

  if (authLoading) {
    return (
      <div className="container mx-auto p-4 sm:p-6 md:p-8">
        <div className="w-full space-y-6">
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-6xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>

        {error ? (
          <Card className="w-full max-w-4xl">
            <CardHeader><CardTitle>Error</CardTitle></CardHeader>
            <CardContent>
              <p>Could not load visit data. You may not have permission to view this page.</p>
              <p className="text-sm text-muted-foreground mt-2">{error.message}</p>
            </CardContent>
          </Card>
        ) : !user ? (
          <Card className="w-full max-w-4xl">
            <CardHeader>
              <CardTitle>Access Denied</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Please log in to view the admin dashboard.</p>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Visitors</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  {loading ? (
                    <Skeleton className="h-8 w-1/2" />
                  ) : (
                    <div className="text-2xl font-bold">{visits?.length ?? 0}</div>
                  )}
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2">
                    <List className="h-5 w-5 text-muted-foreground" />
                    <CardTitle>Visit Logs</CardTitle>
                  </div>
                  <div className="relative w-full sm:max-w-xs">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Search by name or email..."
                      className="w-full rounded-lg bg-card pl-8"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Full Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Purpose of Visit</TableHead>
                        <TableHead>College</TableHead>
                        <TableHead>Course</TableHead>
                        <TableHead className="text-right">Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {loading ? (
                        Array.from({ length: 5 }).map((_, i) => (
                          <TableRow key={i}>
                            <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-48" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-32 ml-auto" /></TableCell>
                          </TableRow>
                        ))
                      ) : filteredVisits && filteredVisits.length > 0 ? (
                        filteredVisits.map((visit) => (
                          <TableRow key={visit.id}>
                            <TableCell className="font-medium">{visit.fullName || 'N/A'}</TableCell>
                            <TableCell>{visit.email}</TableCell>
                            <TableCell>
                              <Badge variant="secondary">{visit.purposeOfVisit}</Badge>
                            </TableCell>
                            <TableCell>{visit.college}</TableCell>
                            <TableCell>{visit.course || 'N/A'}</TableCell>
                            <TableCell className="text-right text-muted-foreground">
                              {visit.timestamp ? format(visit.timestamp.toDate(), 'PP') : 'N/A'}
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={6} className="h-24 text-center">
                            {searchTerm ? 'No visits found for your search.' : 'No visits recorded yet.'}
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
