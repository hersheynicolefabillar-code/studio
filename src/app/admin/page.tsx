'use client';

import { useMemo, useState, HTMLAttributes } from 'react';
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
import { format, type DateRange } from 'date-fns';
import { AlertTriangle, Calendar as CalendarIcon, Download, FileText, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';

interface Visit {
  id: string;
  fullName: string;
  email: string;
  purposeOfVisit: string;
  college: string;
  course: string;
  timestamp: Timestamp;
  status?: 'Inside' | 'Outside';
}

function DatePickerWithRange({ className }: HTMLAttributes<HTMLDivElement>) {
  const [date, setDate] = useState<DateRange | undefined>();

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "w-[260px] justify-start text-left font-normal",
              !date && "text-muted-foreground"
            )}
            disabled
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>mm/dd/yyyy to mm/dd/yyyy</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={setDate}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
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

  if (authLoading && !user) {
    return (
      <div className="container mx-auto p-4 sm:p-6 md:p-8">
        <Card className="w-full max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Please log in to view the admin dashboard. If you are an admin and cannot access this page, please contact support.</p>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  if (error) {
     return (
        <div className="container mx-auto p-4 sm:p-6 md:p-8">
            <Card className="w-full max-w-4xl mx-auto">
                <CardHeader><CardTitle>Permission Error</CardTitle></CardHeader>
                <CardContent>
                <p>You do not have permission to view this page. Administrator access is required.</p>
                <p className="text-sm text-muted-foreground mt-2">{error.message}</p>
                </CardContent>
            </Card>
        </div>
     )
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-7xl mx-auto space-y-6">
        <Tabs defaultValue="visits">
          <TabsList className="bg-transparent p-0 border-b border-border rounded-none">
            <TabsTrigger value="visits" className="rounded-none data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary">Visits Log</TabsTrigger>
            <TabsTrigger value="users" disabled className="rounded-none">Manage Users</TabsTrigger>
          </TabsList>
          <TabsContent value="visits" className="mt-4">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                 <Button variant="outline" disabled className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700">
                    <AlertTriangle className="mr-2 h-4 w-4" /> Reset DB
                 </Button>
                 <DatePickerWithRange />
                 <div className="relative w-full sm:max-w-xs">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Filter by keyword..."
                      className="w-full rounded-lg bg-card pl-8"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                 <div className="flex-grow" />
                 <Button variant="outline" disabled>
                    <FileText className="mr-2 h-4 w-4" /> Export CSV
                 </Button>
                 <Button disabled>
                    <Download className="mr-2 h-4 w-4" /> Export PDF
                 </Button>
              </div>
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[150px]">Date & Time</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Program</TableHead>
                        <TableHead>Reason</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {loading ? (
                        Array.from({ length: 5 }).map((_, i) => (
                          <TableRow key={i}>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-48" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                            <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                          </TableRow>
                        ))
                      ) : filteredVisits && filteredVisits.length > 0 ? (
                        filteredVisits.map((visit) => (
                          <TableRow key={visit.id}>
                            <TableCell>
                              <div className="font-medium">{visit.timestamp ? format(visit.timestamp.toDate(), 'MMM d, yyyy') : 'N/A'}</div>
                              <div className="text-sm text-muted-foreground">{visit.timestamp ? format(visit.timestamp.toDate(), 'p') : ''}</div>
                            </TableCell>
                            <TableCell>
                              <div className="font-medium">{visit.fullName || 'N/A'}</div>
                              <div className="text-sm text-muted-foreground">{visit.email}</div>
                            </TableCell>
                            <TableCell>{visit.course}</TableCell>
                            <TableCell>{visit.purposeOfVisit}</TableCell>
                            <TableCell>
                              <Badge
                                variant={visit.status === 'Inside' ? 'outline' : 'secondary'}
                                className={cn({
                                  'border-green-300 bg-green-50 text-green-700': visit.status === 'Inside',
                                  'border-gray-300 bg-gray-50 text-gray-700': visit.status === 'Outside',
                                })}
                              >
                                {visit.status || 'N/A'}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={5} className="h-24 text-center">
                            {searchTerm ? 'No visits found for your search.' : 'No visits recorded yet.'}
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="users">
            <p>Manage users functionality coming soon.</p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
