"use client";

import { getJobFilters, searchJobs } from "@/actions/job";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { ChevronDown, ChevronLeft, ChevronRight, Eye, Filter, Loader2, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import JobDetailModal from "./JobDetailModal";

export default function JobSearchForm() {
    const [searchQuery, setSearchQuery] = useState("");
    const [results, setResults] = useState([]);
    const [hasSearched, setHasSearched] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // Pagination state
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 0,
        totalJobs: 0,
        pageSize: 20
    });

    // Filter options and selections
    const [filterOptions, setFilterOptions] = useState({
        countries: [],
        experiences: [],
        roles: []
    });
    const [selectedFilters, setSelectedFilters] = useState({
        country: "",
        experience: "",
        role: ""
    });
    const [showFilters, setShowFilters] = useState(false);

    // Job detail modal state
    const [selectedJob, setSelectedJob] = useState(null);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);    // Fetch filter options on first render
    useEffect(() => {
        getJobFilters().then(setFilterOptions).catch((err) => console.error(err));
    }, []);// Reset all filters
    const clearFilters = () => {
        setSelectedFilters({
            country: "",
            experience: "",
            role: ""
        });
        // Reset to first page when clearing filters
        setPagination(prev => ({ ...prev, currentPage: 1 }));
    };    // Handle filter change
    const handleFilterChange = (filterType, value) => {
        setSelectedFilters(prev => ({
            ...prev,
            [filterType]: value
        }));
        // Reset to first page when changing filters
        setPagination(prev => ({ ...prev, currentPage: 1 }));
    };

    // Handle pagination
    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= pagination.totalPages) {
            setPagination(prev => ({ ...prev, currentPage: newPage }));
            // Trigger search with new page
            performSearch(newPage);
        }
    };

    // Handle view job details
    const handleViewDetails = (job) => {
        setSelectedJob(job);
        setIsDetailModalOpen(true);
    };    // Close job detail modal
    const closeDetailModal = () => {
        setIsDetailModalOpen(false);
        setSelectedJob(null);
    };

    // Perform search function (can be called with specific page)
    const performSearch = async (page = pagination.currentPage) => {
        // Reset states
        setError(null);
        setIsLoading(true);
        setHasSearched(true);

        try {
            const result = await searchJobs({ query: searchQuery, ...selectedFilters, page });
            setResults(result.jobs);
            setPagination(result.pagination);
        } catch (err) {
            console.error("Error searching jobs:", err);
            setError("An error occurred while searching for jobs. Please try again.");
            setResults([]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSearch = async (e) => {
        e?.preventDefault();
        // Reset to first page for new search
        setPagination(prev => ({ ...prev, currentPage: 1 }));
        await performSearch(1);
    };    // Automatically search when filters change
    useEffect(() => {
        if (hasSearched) {
            performSearch(1); // Always start from page 1 when filters change
        }
    }, [selectedFilters]);

    return (
        <div className="w-full">
            {/* Search Form */}
            <form onSubmit={handleSearch} className="mb-6">
                <div className="flex gap-2 flex-col sm:flex-row">
                    <div className="flex-1 relative">
                        <Input
                            type="text"
                            placeholder="Job title, for example web developer"
                            aria-label="Job title"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pr-10"
                            disabled={isLoading}
                        />
                        <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setShowFilters(!showFilters)}
                            className="flex items-center gap-1"
                        >
                            <Filter className="h-4 w-4" />
                            Filters
                            <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                        </Button>
                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Searching...
                                </>
                            ) : (
                                "Search"
                            )}
                        </Button>
                    </div>
                </div>

                {/* Filter options */}
                {showFilters && (
                    <div className="mt-4 p-4 border rounded-md dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-medium dark:text-white">Filter Jobs</h3>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={clearFilters}
                                className="h-8 flex items-center text-muted-foreground hover:text-foreground"
                            >
                                <X className="h-3 w-3 mr-1" />
                                Clear filters
                            </Button>
                        </div>

                        <div className="grid gap-4 md:grid-cols-3">
                            {/* Country filter */}
                            <div>
                                <label className="text-sm font-medium mb-1 block dark:text-gray-300">Country</label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className="w-full justify-between text-left font-normal"
                                        >
                                            {selectedFilters.country || "All countries"}
                                            <ChevronDown className="h-4 w-4 opacity-50" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-56 max-h-[300px] overflow-auto">
                                        <DropdownMenuItem
                                            onClick={() => handleFilterChange('country', '')}
                                            className="justify-between"
                                        >
                                            All countries
                                            {selectedFilters.country === "" && <span className="text-primary">✓</span>}
                                        </DropdownMenuItem>
                                        {filterOptions.countries && filterOptions.countries.map((country, idx) => (
                                            <DropdownMenuItem
                                                key={idx}
                                                onClick={() => handleFilterChange('country', country)}
                                                className="justify-between"
                                            >
                                                {country}
                                                {selectedFilters.country === country && <span className="text-primary">✓</span>}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>

                            {/* Experience filter */}
                            <div>
                                <label className="text-sm font-medium mb-1 block dark:text-gray-300">Experience</label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className="w-full justify-between text-left font-normal"
                                        >
                                            {selectedFilters.experience || "All experience levels"}
                                            <ChevronDown className="h-4 w-4 opacity-50" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-56 max-h-[300px] overflow-auto">
                                        <DropdownMenuItem
                                            onClick={() => handleFilterChange('experience', '')}
                                            className="justify-between"
                                        >
                                            All experience levels
                                            {selectedFilters.experience === "" && <span className="text-primary">✓</span>}
                                        </DropdownMenuItem>
                                        {filterOptions.experiences && filterOptions.experiences.map((exp, idx) => (
                                            <DropdownMenuItem
                                                key={idx}
                                                onClick={() => handleFilterChange('experience', exp)}
                                                className="justify-between"
                                            >
                                                {exp}
                                                {selectedFilters.experience === exp && <span className="text-primary">✓</span>}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>

                            {/* Role filter */}
                            <div>
                                <label className="text-sm font-medium mb-1 block dark:text-gray-300">Role</label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className="w-full justify-between text-left font-normal"
                                        >
                                            {selectedFilters.role || "All roles"}
                                            <ChevronDown className="h-4 w-4 opacity-50" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-56 max-h-[300px] overflow-auto">
                                        <DropdownMenuItem
                                            onClick={() => handleFilterChange('role', '')}
                                            className="justify-between"
                                        >
                                            All roles
                                            {selectedFilters.role === "" && <span className="text-primary">✓</span>}
                                        </DropdownMenuItem>
                                        {filterOptions.roles && filterOptions.roles.map((role, idx) => (
                                            <DropdownMenuItem
                                                key={idx}
                                                onClick={() => handleFilterChange('role', role)}
                                                className="justify-between"
                                            >
                                                {role}
                                                {selectedFilters.role === role && <span className="text-primary">✓</span>}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>
                    </div>
                )}
            </form>

            {/* Active filters display */}
            {(selectedFilters.country || selectedFilters.experience || selectedFilters.role) && (
                <div className="flex flex-wrap gap-2 mb-6">
                    {selectedFilters.country && (
                        <div className="flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-primary/10 text-primary dark:bg-primary/20">
                            Country: {selectedFilters.country}
                            <X
                                className="h-3 w-3 cursor-pointer"
                                onClick={() => handleFilterChange('country', '')}
                            />
                        </div>
                    )}
                    {selectedFilters.experience && (
                        <div className="flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-primary/10 text-primary dark:bg-primary/20">
                            Experience: {selectedFilters.experience}
                            <X
                                className="h-3 w-3 cursor-pointer"
                                onClick={() => handleFilterChange('experience', '')}
                            />
                        </div>
                    )}
                    {selectedFilters.role && (
                        <div className="flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-primary/10 text-primary dark:bg-primary/20">
                            Role: {selectedFilters.role}
                            <X
                                className="h-3 w-3 cursor-pointer"
                                onClick={() => handleFilterChange('role', '')}
                            />
                        </div>
                    )}
                </div>
            )}

            {/* Error Message */}
            {error && (
                <div className="bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300 p-4 rounded-lg mb-6">
                    {error}
                </div>
            )}            {/* Results Section */}
            {hasSearched && !isLoading && !error && (
                <div className="space-y-6">
                    {results.length > 0 ? (
                        <>
                            <div className="flex justify-between items-center">
                                <h2 className="text-2xl font-semibold dark:text-white">
                                    Search Results
                                </h2>
                                <div className="text-sm text-muted-foreground dark:text-gray-400">
                                    Showing {((pagination.currentPage - 1) * pagination.pageSize) + 1}-{Math.min(pagination.currentPage * pagination.pageSize, pagination.totalJobs)} of {pagination.totalJobs} jobs
                                </div>
                            </div><div className="grid gap-6 md:grid-cols-2">
                                {results.map((job) => {
                                    // Truncate skills for preview
                                    const skillsPreview = job.skills.length > 100
                                        ? job.skills.substring(0, 100) + "..."
                                        : job.skills;

                                    return (
                                        <div
                                            key={job._id}
                                            className="rounded-lg border bg-card text-card-foreground shadow-sm p-6 hover:shadow-md transition-shadow dark:bg-gray-800 dark:border-gray-700"
                                        >
                                            <h3 className="text-xl font-bold mb-2 dark:text-white">{job.job_title}</h3>
                                            <div className="space-y-2 text-sm">
                                                <div className="flex justify-between">
                                                    <span className="text-muted-foreground dark:text-gray-400">Role</span>
                                                    <span className="font-medium dark:text-gray-200">{job.role}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-muted-foreground dark:text-gray-400">Experience</span>
                                                    <span className="font-medium dark:text-gray-200">{job.experience}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-muted-foreground dark:text-gray-400">Qualifications</span>
                                                    <span className="font-medium dark:text-gray-200 line-clamp-1">{job.qualifications}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-muted-foreground dark:text-gray-400">Salary Range</span>
                                                    <span className="font-medium dark:text-gray-200">{job.salary_range}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-muted-foreground dark:text-gray-400">Country</span>
                                                    <span className="font-medium dark:text-gray-200">{job.country}</span>
                                                </div>
                                            </div>
                                            <div className="mt-4">
                                                <h4 className="text-sm font-medium mb-2 text-muted-foreground dark:text-gray-400">
                                                    Skills Preview
                                                </h4>
                                                <p className="text-sm dark:text-gray-300 line-clamp-2">{skillsPreview}</p>
                                                {job.skills.length > 100 && (
                                                    <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                                                        Open the details to see all skills
                                                    </p>
                                                )}
                                            </div>
                                            <Button
                                                className="w-full mt-4 flex items-center justify-center gap-2"
                                                variant="outline"
                                                onClick={() => handleViewDetails(job)}
                                            >
                                                <Eye className="h-4 w-4" />
                                                View Details
                                            </Button>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Pagination Controls */}
                            {pagination.totalPages > 1 && (
                                <div className="flex items-center justify-between border-t pt-6">
                                    <div className="text-sm text-muted-foreground dark:text-gray-400">
                                        Page {pagination.currentPage} of {pagination.totalPages}
                                    </div>

                                    <div className="flex items-center space-x-2">
                                        {/* Previous Page Button */}
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handlePageChange(pagination.currentPage - 1)}
                                            disabled={pagination.currentPage <= 1 || isLoading}
                                            className="flex items-center gap-1"
                                        >
                                            <ChevronLeft className="h-4 w-4" />
                                            Previous
                                        </Button>

                                        {/* Page Numbers */}
                                        <div className="flex items-center space-x-1">
                                            {/* First page */}
                                            {pagination.currentPage > 3 && (
                                                <>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => handlePageChange(1)}
                                                        disabled={isLoading}
                                                    >
                                                        1
                                                    </Button>
                                                    {pagination.currentPage > 4 && (
                                                        <span className="px-2 text-muted-foreground">...</span>
                                                    )}
                                                </>
                                            )}

                                            {/* Current page and surrounding pages */}
                                            {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                                                let pageNumber;
                                                if (pagination.totalPages <= 5) {
                                                    pageNumber = i + 1;
                                                } else if (pagination.currentPage <= 3) {
                                                    pageNumber = i + 1;
                                                } else if (pagination.currentPage >= pagination.totalPages - 2) {
                                                    pageNumber = pagination.totalPages - 4 + i;
                                                } else {
                                                    pageNumber = pagination.currentPage - 2 + i;
                                                }

                                                if (pageNumber >= 1 && pageNumber <= pagination.totalPages) {
                                                    return (
                                                        <Button
                                                            key={pageNumber}
                                                            variant={pageNumber === pagination.currentPage ? "default" : "outline"}
                                                            size="sm"
                                                            onClick={() => handlePageChange(pageNumber)}
                                                            disabled={isLoading}
                                                            className="min-w-[2.5rem]"
                                                        >
                                                            {pageNumber}
                                                        </Button>
                                                    );
                                                }
                                                return null;
                                            })}

                                            {/* Last page */}
                                            {pagination.currentPage < pagination.totalPages - 2 && (
                                                <>
                                                    {pagination.currentPage < pagination.totalPages - 3 && (
                                                        <span className="px-2 text-muted-foreground">...</span>
                                                    )}
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => handlePageChange(pagination.totalPages)}
                                                        disabled={isLoading}
                                                    >
                                                        {pagination.totalPages}
                                                    </Button>
                                                </>
                                            )}
                                        </div>

                                        {/* Next Page Button */}
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handlePageChange(pagination.currentPage + 1)}
                                            disabled={pagination.currentPage >= pagination.totalPages || isLoading}
                                            className="flex items-center gap-1"
                                        >
                                            Next
                                            <ChevronRight className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-center py-12">
                            <h3 className="text-xl font-medium dark:text-white">No matching jobs found</h3>
                            <p className="text-muted-foreground mt-2 dark:text-gray-400">
                                Try adjusting your search terms or filters
                            </p>
                        </div>
                    )}
                </div>
            )}            {/* Loading State */}
            {isLoading && (
                <div className="flex flex-col items-center justify-center py-12">
                    <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                    <p className="text-muted-foreground dark:text-gray-400">Searching for jobs...</p>
                </div>
            )}

            {/* Job Detail Modal */}
            <JobDetailModal
                job={selectedJob}
                isOpen={isDetailModalOpen}
                onClose={closeDetailModal}
            />
        </div>
    );
}
