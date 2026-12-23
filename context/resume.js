"use client";
import { deleteResumeFromDb, getUserResumesFromDb } from "@/actions/resume";
import { useUser } from "@clerk/nextjs";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const ResumeContext = createContext();

export const useResume = () => useContext(ResumeContext);

export function ResumeProvider({ children }) {
  // null until the list has loaded
  const [resumes, setResumes] = useState(null);
  const { isSignedIn } = useUser();
  const pathname = usePathname();

  const getUserResumes = async () => {
    try {
      setResumes(await getUserResumesFromDb());
    } catch (err) {
      console.error(err);
      setResumes([]);
      toast.error("Your resumes could not be loaded");
    }
  };

  useEffect(() => {
    if (isSignedIn && pathname === "/dashboard/resume") getUserResumes();
  }, [isSignedIn, pathname]);

  const deleteResume = async (id) => {
    try {
      await deleteResumeFromDb(id);
      setResumes((list) => list.filter((resume) => resume._id !== id));
      toast.success("Resume deleted");
    } catch (err) {
      console.error(err);
      toast.error("The resume could not be deleted");
    }
  };

  return <ResumeContext.Provider value={{ resumes, deleteResume }}>{children}</ResumeContext.Provider>;
}
