import { Repeat } from 'lucide-react-native';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useFinance } from '../../src/context/FinanceContext';
import { colors, radius, shadows, spacing } from '../../src/theme/tokens';

const CATEGORY_EMOJIS: Record<string, string> = {
  alimentacion: '🛒',
  comida: '🍽️',
  supermercado: '🛒',
  restaurantes: '🍽️',
  transporte: '🚌',
  vivienda: '🏠',
  alquiler: '🏠',
  hogar: '🏠',
  ocio: '🎬',
  entretenimiento: '🎮',
  salud: '🩺',
  suscripciones: '🔄',
  salario: '💼',
  nomina: '💼',
  ingresos: '💰',
  ahorro: '🐷',
  educacion: '📚',
  ropa: '👕',
  viajes: '✈️',
  servicios: '⚡',
};

const INDEX_EMOJIS: Record<number, string> = {
  0: '☕',
  2: '🎵',
  3: '📺',
  4: '💵',
  5: '🍕',
};

function getCategoryEmoji(category: string): string {
  const normalized = category
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  for (const [key, emoji] of Object.entries(CATEGORY_EMOJIS)) {
    if (normalized.includes(key)) {
      return emoji;
    }
  }
  return '🏷️';
}

export default function ExpensesScreen() {
  const { transactions, report } = useFinance();

  const spent = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  const monthlyAverage = Math.round(Math.max(report.expenseAnalysis.recurringTotal * 2.2, 950));
  const remaining = Math.max(monthlyAverage - spent, 0);
  const isOver = spent > monthlyAverage;
  const spentPercent = Math.min((spent / Math.max(monthlyAverage, 1)) * 100, 100);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Movimientos</Text>
        <Text style={styles.subtitle}>
          Recurrentes detectados: {report.expenseAnalysis.recurringTotal.toFixed(2)} € / mes
        </Text>
      </View>

      <View style={styles.monthlyCard}>
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          <Svg width="100%" height="100%">
            <Defs>
              <LinearGradient id="monthlyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="#064E3B" />
                <Stop offset="50%" stopColor="#047857" />
                <Stop offset="100%" stopColor="#10B981" />
              </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width="100%" height="100%" fill="url(#monthlyGrad)" />
          </Svg>
        </View>

        <View style={styles.monthlyTopRow}>
          <View style={styles.avgPill}>
            <Text style={styles.avgPillText}>😊 Media mes: {monthlyAverage} €</Text>
          </View>
          <Text style={[styles.statusText, isOver && styles.statusTextOver]}>
            {isOver
              ? `Te has pasado +${(spent - monthlyAverage).toFixed(2)} €`
              : `Te quedan ${remaining.toFixed(2)} €`}
          </Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${spentPercent}%` }]} />
        </View>

        <View style={styles.monthlyBottomRow}>
          <Text style={styles.monthlyLabel}>Gastado: {spent.toFixed(2)} €</Text>
          <Text style={styles.monthlyLabel}>Restante: {remaining.toFixed(2)} €</Text>
        </View>
      </View>

      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => (
          <View style={styles.txCard}>
            <View style={styles.txLeft}>
              <Text style={styles.txTitle}>
                {INDEX_EMOJIS[index] ?? getCategoryEmoji(item.category)} {item.title}
              </Text>
              <View style={styles.txMetaRow}>
                <Text style={styles.txCategory}>{item.category}</Text>
                {item.isRecurring && (
                  <View style={styles.recurringPill}>
                    <Repeat color={colors.primaryDark} size={10} />
                    <Text style={styles.recurringText}>Fijo</Text>
                  </View>
                )}
              </View>
            </View>
            <Text
              style={[
                styles.txAmount,
                { color: item.type === 'income' ? colors.primary : colors.textPrimary },
              ]}
            >
              {item.type === 'income' ? '+' : '-'}
              {item.amount.toFixed(2)} €
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.md, paddingBottom: spacing.sm },
  title: { fontSize: 24, fontWeight: '800', color: colors.textPrimary },
  subtitle: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
  monthlyCard: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    padding: spacing.md,
    borderRadius: 28,
    overflow: 'hidden',
    ...shadows.card,
  },
  monthlyTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  avgPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(167, 243, 208, 0.35)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  avgPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#ECFDF5',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#A7F3D0',
  },
  statusTextOver: {
    color: '#FCA5A5',
  },
  progressTrack: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: '#050505',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#34D399',
    borderRadius: radius.pill,
  },
  monthlyBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  monthlyLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#D1FAE5',
  },
  list: { padding: spacing.md, paddingTop: 4 },
  txCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...shadows.card,
  },
  txLeft: { flex: 1, paddingRight: 12 },
  txTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  txMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  txCategory: { fontSize: 12, color: colors.textSecondary },
  recurringPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  recurringText: { fontSize: 10, fontWeight: '700', color: colors.primaryDark },
  txAmount: { fontSize: 16, fontWeight: '800', fontVariant: ['tabular-nums'] },
});
