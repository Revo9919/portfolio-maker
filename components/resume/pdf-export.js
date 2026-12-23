"use client";

import { Button } from '@/components/ui/button';
import { Document, Page, PDFDownloadLink, StyleSheet, Text, View } from '@react-pdf/renderer';
import { htmlToLines } from '@/lib/html-text.mjs';
import { Download } from 'lucide-react';

const styles = StyleSheet.create({
    page: {
        padding: 30,
        fontFamily: 'Times-Roman'
    },
    name: {
        fontSize: 18,
        textAlign: 'center',
        marginBottom: 5,
        fontWeight: 'bold',
        textTransform: 'uppercase'
    },
    contactInfo: {
        fontSize: 10,
        textAlign: 'center',
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'center'
    },
    contactItem: {
        marginHorizontal: 5,
    },
    divider: {
        borderBottomWidth: 1.5,
        marginBottom: 10
    },
    section: {
        marginBottom: 10
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        marginBottom: 5
    },
    organizationRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 8
    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 2
    },
    companyName: {
        fontSize: 10,
        fontWeight: 'bold'
    },
    location: {
        fontSize: 10
    },
    jobTitle: {
        fontSize: 10,
        fontStyle: 'italic'
    },
    dateRange: {
        fontSize: 10
    },
    bullet: {
        fontSize: 10,
        marginLeft: 15,
        marginTop: 2
    },    bulletItem: {
        flexDirection: 'row',
        marginTop: 1
    },
    bulletPoint: {
        width: 10,
        fontSize: 10
    },
    bulletText: {
        flex: 1,
        fontSize: 10,
        paddingRight: 10
    },
    skills: {
        fontSize: 10,
    },
    skillsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap'
    },
    skillItem: {
        width: '50%',
        fontSize: 10,
        marginTop: 2
    },
    interests: {
        marginTop: 5,
        fontSize: 10
    }
});

const ResumePDFDocument = ({ resume }) => (<Document>
    <Page size="A4" style={styles.page}>
        {/* Header with Name and Contact Info */}
        <Text style={[styles.name, { color: resume.themeColor }]}>{resume.name.toUpperCase()}</Text>
        <View style={styles.contactInfo}>
            {resume.address && <Text style={styles.contactItem}>{resume.address}</Text>}
            {resume.address && resume.phone && <Text style={styles.contactItem}>|</Text>}
            {resume.phone && <Text style={styles.contactItem}>{resume.phone}</Text>}
            {((resume.address || resume.phone) && resume.email) && <Text style={styles.contactItem}>|</Text>}
            {resume.email && <Text style={styles.contactItem}>{resume.email}</Text>}
            {((resume.address || resume.phone || resume.email) && resume.linkedin) && <Text style={styles.contactItem}>|</Text>}
            {resume.linkedin && <Text style={styles.contactItem}>{resume.linkedin}</Text>}
        </View>
        <View style={[styles.divider, { borderColor: resume.themeColor }]} />

        {/* Summary Section */}
        <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: resume.themeColor }]}>Summary</Text>
            <View style={[styles.divider, { borderColor: resume.themeColor }]} />
            <Text style={styles.skills}>{htmlToLines(resume.summary).join("\n")}</Text>
        </View>

        {/* Work Experience Section */}
        <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: resume.themeColor }]}>Work Experience</Text>
            <View style={[styles.divider, { borderColor: resume.themeColor }]} />            {resume.experience?.map((exp, index) => (
                <View key={`exp-${index}`} style={{ marginBottom: 4 }}>
                    <View style={styles.organizationRow}>
                        <Text style={styles.companyName}>{exp.company}</Text>
                        <Text style={styles.location}>{exp.address}</Text>
                    </View>
                    <View style={styles.titleRow}>
                        <Text style={styles.jobTitle}>{exp.title}</Text>
                        <Text style={styles.dateRange}>{exp.startDate} - {exp.endDate}</Text>
                    </View>
                    {htmlToLines(exp.summary).map((point, i) => (
                        <View key={`bullet-${index}-${i}`} style={styles.bulletItem}>
                            <Text style={styles.bulletPoint}>• </Text>
                            <Text style={styles.bulletText}>{point}</Text>
                        </View>
                    ))}
                </View>
            ))}
        </View>

        {/* Project Experience Section (if available) */}
        {resume.projectExperience?.length > 0 && (
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: resume.themeColor }]}>Project Experience</Text>
                <View style={[styles.divider, { borderColor: resume.themeColor }]} />                {resume.projectExperience?.map((proj, index) => (
                    <View key={`proj-${index}`} style={{ marginBottom: 4 }}>
                        <View style={styles.organizationRow}>
                            <Text style={styles.companyName}>{proj.organization}</Text>
                            <Text style={styles.location}>{proj.location}</Text>
                        </View>
                        <View style={styles.titleRow}>
                            <Text style={styles.jobTitle}>{proj.title}</Text>
                            <Text style={styles.dateRange}>{proj.startDate} - {proj.endDate}</Text>
                        </View>
                        {htmlToLines(proj.description).map((point, i) => (
                            <View key={`bullet-proj-${index}-${i}`} style={styles.bulletItem}>
                                <Text style={styles.bulletPoint}>• </Text>
                                <Text style={styles.bulletText}>{point}</Text>
                            </View>
                        ))}
                    </View>
                ))}
            </View>
        )}

        {/* Leadership Experience Section (if available) */}
        {resume.leadershipExperience?.length > 0 && (
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: resume.themeColor }]}>Leadership Experience</Text>
                <View style={[styles.divider, { borderColor: resume.themeColor }]} />                {resume.leadershipExperience?.map((lead, index) => (
                    <View key={`lead-${index}`} style={{ marginBottom: 4 }}>
                        <View style={styles.organizationRow}>
                            <Text style={styles.companyName}>{lead.organization}</Text>
                            <Text style={styles.location}>{lead.location}</Text>
                        </View>
                        <View style={styles.titleRow}>
                            <Text style={styles.jobTitle}>{lead.title}</Text>
                            <Text style={styles.dateRange}>{lead.startDate} - {lead.endDate}</Text>
                        </View>
                        {htmlToLines(lead.description).map((point, i) => (
                            <View key={`bullet-lead-${index}-${i}`} style={styles.bulletItem}>
                                <Text style={styles.bulletPoint}>• </Text>
                                <Text style={styles.bulletText}>{point}</Text>
                            </View>
                        ))}
                    </View>
                ))}
            </View>
        )}

        {/* Education Section */}
        <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: resume.themeColor }]}>Education</Text>
            <View style={[styles.divider, { borderColor: resume.themeColor }]} />            {resume.education?.map((edu, index) => (
                <View key={`edu-${index}`} style={{ marginBottom: 4 }}>
                    <View style={styles.organizationRow}>
                        <Text style={styles.companyName}>{edu.name}</Text>
                        <Text style={styles.location}>{edu.address}</Text>
                    </View>
                    <View style={styles.titleRow}>
                        <Text style={styles.jobTitle}>{edu.qualification}</Text>
                        <Text style={styles.dateRange}>Graduation Date: {edu.year}</Text>
                    </View>
                </View>
            ))}
        </View>

        {/* Skills & Interests Section */}
        <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: resume.themeColor }]}>Skills & Interests</Text>
            <View style={[styles.divider, { borderColor: resume.themeColor }]} />            <Text style={styles.skills}>
                Skills: {resume.skills?.map((skill, i) =>
                    `${skill.name}${i < resume.skills.length - 1 ? ', ' : ''}`
                )}
            </Text>

            {resume.interests?.length > 0 && (
                <Text style={{ ...styles.interests, marginTop: 5 }}>
                    Interests: {resume.interests?.map((interest, i) =>
                        `${interest}${i < resume.interests.length - 1 ? ', ' : ''}`
                    )}
                </Text>
            )}
        </View>

        {/* Custom Section (if available) */}
        {resume.customSection?.title && (
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: resume.themeColor }]}>{resume.customSection.title}</Text>
                <View style={[styles.divider, { borderColor: resume.themeColor }]} />
                <Text style={styles.skills}>{resume.customSection.content?.replace(/<\/?[^>]+(>|$)/g, "")}</Text>
            </View>
        )}
    </Page>
</Document>
);

export default function ResumePDFExport({ resume }) {
    if (!resume) return null;

    const formatDate = (date) => {
        const d = new Date(date);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    };

    const getResumeFileName = () => {
        const name = resume.name.replace(/\s+/g, '_');
        const title = resume.title ? `_${resume.title.replace(/\s+/g, '_')}` : '';
        const date = formatDate(new Date());
        return `${name}${title}_Resume_${date}.pdf`;
    };

    const fileName = getResumeFileName();

    return (
        <div className="mt-4">
            <PDFDownloadLink
                document={<ResumePDFDocument resume={resume} />}
                fileName={fileName}
            >
                {({ loading }) => (
                    <Button disabled={loading} className="w-full">
                        <Download className="mr-2 h-4 w-4" />
                        {loading ? 'Preparing Document...' : 'Download PDF'}
                    </Button>
                )}
            </PDFDownloadLink>
        </div>
    );
}
