"use client";

import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function NextStepsCard() {
    return (
        <div className="mt-8 border-t pt-8">
            <h3 className="text-xl font-semibold mb-4">Next steps</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card p-5">
                    <h4 className="font-medium mb-2">Create a matching cover letter</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                        Write a letter for one job, using the job description.
                    </p>
                    <Link href="/cover-letter/create">
                        <Button className="w-full">Create Cover Letter</Button>
                    </Link>
                </div>
                <div className="card p-5">
                    <h4 className="font-medium mb-2">Look up job titles</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                        See the skills, qualifications and salary range of a job title.
                    </p>
                    <Link href="/job-matching">
                        <Button variant="outline" className="w-full">Find Jobs</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
