import { useRouter } from 'expo-router';
import { ArrowDownLeft, ArrowUpRight, Sparkles } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SemiCircularGauge } from '../../src/components/SemiCircularGauge';
import { useFinance } from '../../src/context/FinanceContext';
import { colors, radius, shadows, spacing } from '../../src/theme/tokens';

export default function HomeScreen() {
  const { report } = useFinance();
  const router = useRouter();
  const netBalance = report.expenseAnalysis.totalIncome - report.expenseAnalysis.totalExpenses;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Hero verde estilo Acorns */}
        <View style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <Text style={styles.greeting}>Hola, tu economía hoy</Text>
            <TouchableOpacity
              style={styles.askPill}
              onPress={() => router.push('/(tabs)/coach')}
            >
              <Sparkles color={colors.textOnPrimary} size={14} />
              <Text style={styles.askPillText}>Ask</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.heroBalance}>{netBalance.toFixed(2)} €</Text>
          <Text style={styles.heroSub}>Balance neto disponible este mes</Text>

          <View style={styles.pillRow}>
            <View style={styles.metricChip}>
              <ArrowDownLeft color={colors.primary} size={14} />
              <Text style={styles.metricChipText}>
                Ingresos: {report.expenseAnalysis.totalIncome.toFixed(0)} €
              </Text>
            </View>
            <View style={styles.metricChip}>
              <ArrowUpRight color={colors.danger} size={14} />
              <Text style={styles.metricChipText}>
                Gastos: {report.expenseAnalysis.totalExpenses.toFixed(0)} €
              </Text>
            </View>
          </View>
        </View>

        {/* Gauge Semicircular */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Progreso de Metas</Text>
          <SemiCircularGauge
            value={report.budgetPlan.totalSaved}
            maxValue={report.budgetPlan.totalGoalTarget || 1}
            label={`Meta total: ${report.budgetPlan.totalGoalTarget.toFixed(0)} €`}
            sublabel={`Presupuesto usado: ${report.budgetPlan.budgetUsagePercent}%`}
          />
        </View>

        {/* Insights Multiagente */}
        <Text style={styles.sectionHeader}>Equipo Multiagente (3 Subagentes)</Text>
        {report.insights.slice(0, 4).map((item) => (
          <View key={item.id} style={styles.insightCard}>
            <View style={styles.insightBadge}>
              <Text style={styles.insightBadgeText}>{item.agentName}</Text>
            </View>
            <Text style={styles.insightTitle}>{item.title}</Text>
            <Text style={styles.insightMessage}>{item.message}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { padding: spacing.md, paddingBottom: spacing.xl },
  heroCard: {
    backgroundColor: colors.heroGreen,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.card,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: { color: colors.textOnPrimary, fontSize: 14, fontWeight: '600', opacity: 0.9 },
  askPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  askPillText: { color: colors.textOnPrimary, fontWeight: '700', fontSize: 13 },
  heroBalance: {
    color: colors.textOnPrimary,
    fontSize: 36,
    fontWeight: '800',
    marginTop: 12,
    fontVariant: ['tabular-nums'],
  },
  heroSub: { color: colors.textOnPrimary, opacity: 0.85, fontSize: 13, marginTop: 4 },
  pillRow: { flexDirection: 'row', gap: 10, marginTop: 16 },
  metricChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  metricChipText: { color: colors.textPrimary, fontSize: 12, fontWeight: '600' },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.card,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.textPrimary, marginBottom: 4 },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
    marginTop: 4,
  },
  insightCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadows.card,
  },
  insightBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    marginBottom: 6,
  },
  insightBadgeText: { color: colors.primaryDark, fontSize: 11, fontWeight: '700' },
  insightTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  insightMessage: { fontSize: 13, color: colors.textSecondary, marginTop: 4, lineHeight: 18 },
});
