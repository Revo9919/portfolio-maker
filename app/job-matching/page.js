import JobSearchForm from "@/components/job-matching/JobSearchForm";

export default function JobMatchingPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    Job research
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300">
                    Look up the skills, qualifications and salary range of a job title.
                </p>
            </div>

            <JobSearchForm />
        </div>
    );
}
