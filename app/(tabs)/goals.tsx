import { Plane, Shield, Sparkles } from 'lucide-react-native';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useFinance } from '../../src/context/FinanceContext';
import { colors, radius, shadows, spacing } from '../../src/theme/tokens';

const BUDGET_EMOJIS: Record<string, string> = {
  alimentacion: '🥩',
  restauracion: '🎂',
  restaurantes: '🎂',
  suscripciones: '🎬',
  ocio: '🎮',
  transporte: '🚌',
};

function getBudgetEmoji(category: string): string {
  const normalized = category
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  for (const [key, emoji] of Object.entries(BUDGET_EMOJIS)) {
    if (normalized.includes(key)) {
      return emoji;
    }
  }
  return '💳';
}

const BUDGET_AI_TIPS: Record<string, string> = {
  alimentacion: 'Este mes las legumbres y el cordero están a mitad de precio.',
  restauracion: 'Este mes todavía tienes que ir a dos cumpleaños.',
  restaurantes: 'Este mes todavía tienes que ir a dos cumpleaños.',
  suscripciones: 'Hace mucho que no entras en Prime Video; te recomiendo cancelar la suscripción.',
  transporte: 'Puedes solicitar un bono joven para ahorrar en tus trayectos.',
};

function getBudgetAiTip(category: string): string | null {
  const normalized = category
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  for (const [key, tip] of Object.entries(BUDGET_AI_TIPS)) {
    if (normalized.includes(key)) {
      return tip;
    }
  }
  return null;
}

export default function GoalsScreen() {
  const { goals, budgets, contributeToGoal } = useFinance();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heroTitle}>Metas de Ahorro</Text>
        <Text style={styles.subtitle}>Toca una meta para aportar +25 € al instante</Text>

        {/* Grid 2 columnas estilo Truebill con jerarquía principal */}
        <View style={styles.grid}>
          {goals.map((goal) => {
            const pct = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
            return (
              <TouchableOpacity
                key={goal.id}
                style={styles.heroGoalCard}
                onPress={() => contributeToGoal(goal.id, 25)}
                activeOpacity={0.85}
              >
                <View style={StyleSheet.absoluteFill} pointerEvents="none">
                  <Svg width="100%" height="100%">
                    <Defs>
                      <LinearGradient id={`goalGrad-${goal.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <Stop offset="0%" stopColor="#064E3B" />
                        <Stop offset="50%" stopColor="#047857" />
                        <Stop offset="100%" stopColor="#10B981" />
                      </LinearGradient>
                    </Defs>
                    <Rect x="0" y="0" width="100%" height="100%" fill={`url(#goalGrad-${goal.id})`} />
                  </Svg>
                </View>

                <View style={styles.heroIconCircle}>
                  {goal.icon === 'shield' ? (
                    <Shield color="#ECFDF5" size={24} />
                  ) : (
                    <Plane color="#ECFDF5" size={24} />
                  )}
                </View>
                <Text style={styles.heroGoalTitle}>{goal.title}</Text>
                <Text style={styles.heroGoalAmount}>
                  {goal.currentAmount.toFixed(0)} € / {goal.targetAmount.toFixed(0)} €
                </Text>
                <View style={styles.heroProgressTrack}>
                  <View style={[styles.heroProgressFill, { width: `${pct}%` }]} />
                </View>
                <Text style={styles.heroPctText}>{pct}% completado</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.priorityPill}>
          <Text style={styles.priorityPillText}>🔥 Estas son tus prioridades, ¡sigue así!</Text>
        </View>

        <Text style={[styles.sectionTitle, { marginTop: spacing.lg, marginBottom: spacing.sm }]}>Capricho</Text>
        <View style={styles.caprichoRow}>
          <View style={[styles.goalCard, styles.featuredGoalCard]}>
            <View style={styles.ringWrapper}>
              <Svg width={84} height={84} viewBox="0 0 84 84">
                <Circle
                  cx="42"
                  cy="42"
                  r="35"
                  stroke="#E5E7EB"
                  strokeWidth="8"
                  fill="none"
                />
                <Circle
                  cx="42"
                  cy="42"
                  r="35"
                  stroke={colors.primary}
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={2 * Math.PI * 35}
                  strokeDashoffset={2 * Math.PI * 35 * (1 - 0.76)}
                  strokeLinecap="round"
                  rotation="-90"
                  origin="42, 42"
                />
              </Svg>
              <Text style={styles.ringEmoji}>🧥</Text>
            </View>
            <Text style={styles.goalTitle}>Abrigo Zara</Text>
            <Text style={styles.goalAmount}>80 €</Text>
            <Text style={styles.pctText}>76% completado</Text>
          </View>

          <View style={styles.caprichoBubble}>
            <View style={StyleSheet.absoluteFill} pointerEvents="none">
              <Svg width="100%" height="100%">
                <Defs>
                  <LinearGradient id="caprichoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <Stop offset="0%" stopColor="#064E3B" />
                    <Stop offset="50%" stopColor="#047857" />
                    <Stop offset="100%" stopColor="#10B981" />
                  </LinearGradient>
                </Defs>
                <Rect x="0" y="0" width="100%" height="100%" fill="url(#caprichoGrad)" />
              </Svg>
            </View>
            <Text style={styles.caprichoBubbleTitle}>🎁 Regalo de Navidad</Text>
            <Text style={styles.caprichoBubbleText}>
              Estos son los ahorros de las propinas del bar
            </Text>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { marginTop: spacing.lg }]}>Presupuestos Mensuales</Text>
        {budgets.map((b) => {
          const pct = Math.min(100, Math.round((b.spent / b.limit) * 100));
          const aiTip = getBudgetAiTip(b.category);
          return (
            <View key={b.id} style={styles.budgetCard}>
              <View style={styles.budgetRow}>
                <Text style={styles.budgetCat}>
                  {getBudgetEmoji(b.category)} {b.category}
                </Text>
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
              {aiTip && (
                <View style={styles.aiTipBubble}>
                  <Sparkles color="#7C3AED" size={13} />
                  <Text style={styles.aiTipText}>{aiTip}</Text>
                </View>
              )}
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
  heroTitle: { fontSize: 26, fontWeight: '800', color: colors.textPrimary },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  subtitle: { fontSize: 13, color: colors.textSecondary, marginTop: 4, marginBottom: spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  heroGoalCard: {
    width: '48%',
    borderRadius: 28,
    padding: spacing.md,
    overflow: 'hidden',
    ...shadows.card,
  },
  heroIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(167, 243, 208, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  heroGoalTitle: { fontSize: 16, fontWeight: '800', color: '#FFFFFF' },
  heroGoalAmount: { fontSize: 13, fontWeight: '600', color: '#D1FAE5', marginTop: 4 },
  heroProgressTrack: {
    height: 9,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(2, 44, 34, 0.65)',
    marginTop: 12,
    overflow: 'hidden',
  },
  heroProgressFill: { height: '100%', backgroundColor: '#A7F3D0', borderRadius: radius.pill },
  heroPctText: { fontSize: 12, fontWeight: '700', color: '#A7F3D0', marginTop: 6 },
  priorityPill: {
    alignSelf: 'flex-start',
    marginTop: spacing.md,
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FCD34D',
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  priorityPillText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#B45309',
  },
  goalCard: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    ...shadows.card,
  },
  featuredGoalCard: {
    alignItems: 'center',
  },
  ringWrapper: {
    width: 84,
    height: 84,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  ringEmoji: {
    position: 'absolute',
    fontSize: 30,
  },
  caprichoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  caprichoBubble: {
    flex: 1,
    borderTopLeftRadius: 28,
    borderBottomLeftRadius: 28,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    marginRight: -spacing.md,
    paddingVertical: spacing.md,
    paddingLeft: spacing.md,
    paddingRight: spacing.md + 8,
    overflow: 'hidden',
    ...shadows.card,
  },
  caprichoBubbleTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#ECFDF5',
    marginBottom: 6,
  },
  caprichoBubbleText: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
    color: '#A7F3D0',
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
  aiTipBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    backgroundColor: '#F5F3FF',
    borderWidth: 1,
    borderColor: '#DDD6FE',
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  aiTipText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500',
    color: '#5B21B6',
  },
});
