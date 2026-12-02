import { Plane, Shield } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFinance } from '../../src/context/FinanceContext';
import { colors, radius, shadows, spacing } from '../../src/theme/tokens';

export default function GoalsScreen() {
  const { goals, budgets, contributeToGoal } = useFinance();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Metas de Ahorro</Text>
        <Text style={styles.subtitle}>Toca una meta para aportar +25 € al instante</Text>

        {/* Grid 2 columnas estilo Truebill */}
        <View style={styles.grid}>
          {goals.map((goal) => {
            const pct = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
            return (
              <TouchableOpacity
                key={goal.id}
                style={styles.goalCard}
                onPress={() => contributeToGoal(goal.id, 25)}
                activeOpacity={0.8}
              >
                <View style={styles.iconCircle}>
                  {goal.icon === 'shield' ? (
                    <Shield color={colors.primary} size={22} />
                  ) : (
                    <Plane color={colors.primary} size={22} />
                  )}
                </View>
                <Text style={styles.goalTitle}>{goal.title}</Text>
                <Text style={styles.goalAmount}>
                  {goal.currentAmount.toFixed(0)} € / {goal.targetAmount.toFixed(0)} €
                </Text>
                <View style={styles.progressTrack}>
                  <View style={[styles.progressFill, { width: `${pct}%` }]} />
                </View>
                <Text style={styles.pctText}>{pct}% completado</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={[styles.title, { marginTop: spacing.lg }]}>Presupuestos Mensuales</Text>
        {budgets.map((b) => {
          const pct = Math.min(100, Math.round((b.spent / b.limit) * 100));
          return (
            <View key={b.id} style={styles.budgetCard}>
              <View style={styles.budgetRow}>
                <Text style={styles.budgetCat}>{b.category}</Text>
                <Text style={styles.budgetNums}>
                  {b.spent.toFixed(0)} € / {b.limit.toFixed(0)} €
                </Text>
              </View>
              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${pct}%`,
                      backgroundColor: pct >= 90 ? colors.danger : colors.primary,
                    },
                  ]}
                />
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { padding: spacing.md, paddingBottom: spacing.xl },
  title: { fontSize: 22, fontWeight: '800', color: colors.textPrimary },
  subtitle: { fontSize: 13, color: colors.textSecondary, marginTop: 4, marginBottom: spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  goalCard: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    ...shadows.card,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  goalTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  goalAmount: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  progressTrack: {
    height: 6,
    backgroundColor: colors.surfaceSecondary,
    borderRadius: 3,
    marginTop: 10,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: colors.primary, borderRadius: 3 },
  pctText: { fontSize: 11, fontWeight: '600', color: colors.primaryDark, marginTop: 6 },
  budgetCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.sm,
    ...shadows.card,
  },
  budgetRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  budgetCat: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  budgetNums: { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
});
