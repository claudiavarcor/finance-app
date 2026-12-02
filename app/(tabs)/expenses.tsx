import { Repeat } from 'lucide-react-native';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFinance } from '../../src/context/FinanceContext';
import { colors, radius, shadows, spacing } from '../../src/theme/tokens';

export default function ExpensesScreen() {
  const { transactions, report } = useFinance();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Movimientos</Text>
        <Text style={styles.subtitle}>
          Recurrentes detectados: {report.expenseAnalysis.recurringTotal.toFixed(2)} € / mes
        </Text>
      </View>

      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.txCard}>
            <View style={styles.txLeft}>
              <Text style={styles.txTitle}>{item.title}</Text>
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
