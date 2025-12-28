import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { Assessment } from "../types";
import type { Group } from "./types";

type Props = {
  assessment: Assessment;
  groupedCredits: Group[];
};

const styles = StyleSheet.create({
  page: { padding: 24, fontSize: 10 },
  title: { fontSize: 18, marginBottom: 8 },
  subtitle: { fontSize: 11, marginBottom: 12 },
  sectionTitle: { fontSize: 12, marginTop: 12, marginBottom: 6 },
  creditRow: { marginBottom: 2 },
  muted: { color: "#555" }
});

export const AssessmentReport = ({ assessment, groupedCredits }: Props) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>{assessment.name}</Text>
      <Text style={styles.subtitle}>
        Certification Level: {assessment.certificationLevel}
      </Text>

      {groupedCredits.map(group => (
        <View key={group.key}>
          <Text style={styles.sectionTitle}>
            {group.key}
            {group.meta ? ` — ${group.meta.name}` : ""}
          </Text>

          {group.credits.map(c => (
            <Text key={c._id} style={styles.creditRow}>
              {c.code} | 
              Pts: {c.isRequired ? "-" : c.maxPoints ?? 0} | 
              {c.selection.bucket}
              {c.selection.notes
                ? ` | Notes: ${c.selection.notes}`
                : <Text style={styles.muted}> | Notes: —</Text>}
            </Text>
          ))}
        </View>
      ))}
    </Page>
  </Document>
);
