"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { getCoverLetterById } from '@/actions/cover-letter';
import CoverLetterPreview from '@/components/cover-letter/preview';
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { PDFDownloadLink, Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

// Create styles for PDF
const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 20,
    textAlign: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  contactInfo: {
    fontSize: 10,
    marginBottom: 5,
  },
  date: {
    marginBottom: 10,
    fontSize: 10,
  },
  recipient: {
    marginBottom: 10,
    fontSize: 10,
  },
  greeting: {
    marginBottom: 10,
    fontSize: 10,
  },
  section: {
    marginBottom: 10,
    fontSize: 10,
    lineHeight: 1.5,
  },
  signature: {
    marginTop: 20,
    fontSize: 10,
  },
  signatureName: {
    marginTop: 15,
    fontSize: 10,
  },
});

export default function DownloadCoverLetterPage({ params }) {
  const [coverLetter, setCoverLetter] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const router = useRouter();

  React.useEffect(() => {
    async function loadCoverLetter() {
      try {
        const data = await getCoverLetterById(params.id);
        if (!data) {
          router.push('/dashboard/cover-letter');
          return;
        }
        setCoverLetter(data);
      } catch (error) {
        console.error('Error loading cover letter:', error);
      } finally {
        setLoading(false);
      }
    }
    
    loadCoverLetter();
  }, [params.id, router]);

  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });


  // Proper PDF Component using react-pdf elements
  const CoverLetterPDF = () => {
    if (!coverLetter) return null;
    
    const greeting = coverLetter.recipientName 
      ? `Dear ${coverLetter.recipientName},` 
      : coverLetter.recipientTitle 
        ? `Dear ${coverLetter.recipientTitle},`
        : 'Dear Hiring Manager,';

    const cleanIntroduction = coverLetter.introduction
      .replace(/^Dear\s+[^,]*,\s*/i, '')
      .trim();
      
    const cleanConclusion = coverLetter.conclusion
      .replace(/\s*Sincerely,\s*[\s\S]*$/i, '')
      .trim();

    return (
      <Document>
        <Page size="A4" style={styles.page}>
          {/* Header with personal information */}
          <View style={styles.header}>
            <Text style={styles.title}>{coverLetter.fullName}</Text>
            {coverLetter.email && <Text style={styles.contactInfo}>{coverLetter.email}</Text>}
            {coverLetter.phone && <Text style={styles.contactInfo}>{coverLetter.phone}</Text>}
            {coverLetter.address && <Text style={styles.contactInfo}>{coverLetter.address}</Text>}
          </View>

          {/* Date */}
          <View style={styles.date}>
            <Text>{coverLetter.date || currentDate}</Text>
          </View>

          {/* Recipient information */}
          {(coverLetter.recipientName || coverLetter.recipientTitle || coverLetter.company) && (
            <View style={styles.recipient}>
              {coverLetter.recipientName && <Text>{coverLetter.recipientName}</Text>}
              {coverLetter.recipientTitle && <Text>{coverLetter.recipientTitle}</Text>}
              {coverLetter.company && <Text>{coverLetter.company}</Text>}
            </View>
          )}

          {/* Greeting */}
          <View style={styles.greeting}>
            <Text>{greeting}</Text>
          </View>

          {/* Introduction */}
          <View style={styles.section}>
            <Text>{cleanIntroduction}</Text>
          </View>

          {/* Body */}
          <View style={styles.section}>
            <Text>{coverLetter.body}</Text>
          </View>

          {/* Conclusion */}
          <View style={styles.section}>
            <Text>{cleanConclusion}</Text>
          </View>

          {/* Signature */}
          <View style={styles.signature}>
            <Text>{coverLetter.signature || 'Sincerely,'}</Text>
            <Text style={styles.signatureName}>{coverLetter.fullName}</Text>
          </View>
        </Page>
      </Document>
    );
  };

  if (loading) {
    return (
      <div className="container max-w-4xl mx-auto py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 w-1/3 mb-8 rounded"></div>
          <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center items-center min-h-screen mx-5 my-20 overflow-auto">
      <div className="text-center w-full md:w-2/3">
        <h2 className="font-bold text-lg print:hidden">
          Your cover letter is ready
        </h2>
        <p className="print:hidden">Download it as a PDF or print it.</p>

        <div className="my-8 flex justify-center gap-3 print:hidden">
          {coverLetter && (
            <PDFDownloadLink
              document={<CoverLetterPDF />}
              fileName={`${coverLetter.title.replace(/ /g, '_')}_CoverLetter.pdf`}
            >
              {({ loading: pdfLoading }) => (
                <Button>{pdfLoading ? 'Preparing the PDF...' : 'Download PDF'}</Button>
              )}
            </PDFDownloadLink>
          )}
          <Button variant="outline" onClick={() => window.print()}>Print</Button>
        </div>

        {coverLetter && (
          <div className="border dark:border-gray-700 rounded-lg p-6 bg-white dark:bg-gray-800 shadow-lg print:border-0 print:shadow-none print:bg-transparent print-content">
            <CoverLetterPreview coverLetter={coverLetter} />
          </div>
        )}
        <div className="mb-10"></div>
      </div>
    </div>
  );
}
