import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useFinance } from '../src/context/FinanceContext';
import { ExpenseCategory, TransactionType } from '../src/services/types';
import { colors, radius, spacing } from '../src/theme/tokens';

const CATEGORIES: ExpenseCategory[] = [
  'Alimentación',
  'Restauración',
  'Transporte',
  'Suscripciones',
  'Ocio',
  'Otros',
];

export default function AddTransactionModal() {
  const { addTransaction } = useFinance();
  const router = useRouter();

  const [type, setType] = useState<TransactionType>('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('Alimentación');

  const handleSave = async () => {
    const parsed = parseFloat(amount.replace(',', '.'));
    if (!title.trim() || isNaN(parsed) || parsed <= 0) return;

    await addTransaction({
      title: title.trim(),
      amount: parsed,
      type,
      category: type === 'income' ? 'Ingreso' : category,
      date: new Date().toISOString(),
    });
    router.back();
  };

  return (
    <View style={styles.container}>
      <View style={styles.typeRow}>
        <TouchableOpacity
          style={[styles.typeBtn, type === 'expense' && styles.typeBtnActive]}
          onPress={() => setType('expense')}
        >
          <Text style={[styles.typeText, type === 'expense' && styles.typeTextActive]}>Gasto</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.typeBtn, type === 'income' && styles.typeBtnActive]}
          onPress={() => setType('income')}
        >
          <Text style={[styles.typeText, type === 'income' && styles.typeTextActive]}>Ingreso</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Concepto</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej: Compra semanal"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Importe (€)</Text>
      <TextInput
        style={styles.input}
        placeholder="0.00"
        keyboardType="decimal-pad"
        value={amount}
        onChangeText={setAmount}
      />

      {type === 'expense' && (
        <>
          <Text style={styles.label}>Categoría</Text>
          <View style={styles.catGrid}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.catChip, category === cat && styles.catChipActive]}
                onPress={() => setCategory(cat)}
              >
                <Text style={[styles.catText, category === cat && styles.catTextActive]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveText}>Guardar movimiento</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  typeRow: { flexDirection: 'row', gap: 10, marginBottom: spacing.lg },
  typeBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  typeBtnActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  typeText: { fontWeight: '700', color: colors.textSecondary },
  typeTextActive: { color: colors.textOnPrimary },
  label: { fontSize: 13, fontWeight: '700', color: colors.textPrimary, marginBottom: 6 },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 14,
    fontSize: 15,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: spacing.xl },
  catChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  catChipActive: { backgroundColor: colors.primaryLight, borderColor: colors.primary },
  catText: { fontSize: 12, fontWeight: '600', color: colors.textSecondary },
  catTextActive: { color: colors.primaryDark },
  saveBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: radius.md,
    alignItems: 'center',
    marginTop: 'auto',
  },
  saveText: { color: colors.textOnPrimary, fontSize: 16, fontWeight: '800' },
});
