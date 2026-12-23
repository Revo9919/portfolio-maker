"use client";

import { getNetworkingEmails } from '@/actions/networking-email';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Plus, Copy, Edit } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';

export default function DashboardNetworkingEmailCard() {
  const [networkingEmails, setNetworkingEmails] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function loadNetworkingEmails() {
      try {
        const data = await getNetworkingEmails();
        setNetworkingEmails(data);
      } catch (error) {
        console.error('Error loading networking emails:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadNetworkingEmails();
  }, []);

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Mail className="mr-2 text-primary" size={20} />
          Networking Emails
        </CardTitle>
        <CardDescription>Manage your professional networking emails</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="h-24 flex items-center justify-center">
            <div className="animate-pulse text-gray-500">Loading...</div>
          </div>
        ) : networkingEmails.length > 0 ? (
          <div className="space-y-3">
            {networkingEmails.slice(0, 3).map(email => (
              <div 
                key={email._id} 
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-md"
              >
                <div className="truncate flex-1">
                  <p className="font-medium truncate">{email.title}</p>
                  <p className="text-sm text-muted-foreground truncate">
                    To: {email.recipientName}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link 
                    href={`/networking-email/${email._id}`}
                    className="flex items-center justify-center px-2.5 py-1 rounded-md text-xs font-medium text-white bg-primary hover:bg-primary/90 transition-all shadow-sm"
                  >
                    <Edit className="h-3.5 w-3.5 mr-1" />
                    Edit
                  </Link>
                  <Link 
                    href={`/networking-email/${email._id}`}
                    className="flex items-center justify-center px-2.5 py-1 rounded-md text-xs font-medium border border-border bg-background text-foreground hover:bg-muted transition-all shadow-sm"
                  >
                    <Copy className="h-3.5 w-3.5 mr-1" />
                    View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-24 flex flex-col items-center justify-center">
            <p className="text-muted-foreground mb-2">No networking emails created yet</p>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => router.push('/networking-email/create')}
            >
              Create your first networking email
            </Button>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button 
          variant="outline" 
          size="sm" 
          asChild
        >
          <Link href="/dashboard/networking-email">View All</Link>
        </Button>
        <Button 
          size="sm" 
          asChild
        >
          <Link href="/networking-email/create">
            <Plus className="mr-1 h-4 w-4" />
            New Networking Email
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
