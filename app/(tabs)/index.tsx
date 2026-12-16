import { useRouter } from 'expo-router';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Flame,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Trophy,
  Wallet,
  Zap,
} from 'lucide-react-native';
import React, { useState } from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Defs, Ellipse, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { MeditativeSavingsCard } from '../../src/components/MeditativeSavingsCard';
import { SemiCircularGauge } from '../../src/components/SemiCircularGauge';
import { useFinance } from '../../src/context/FinanceContext';
import { colors, radius, shadows, spacing } from '../../src/theme/tokens';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CAROUSEL_CARD_WIDTH = SCREEN_WIDTH * 0.82;

export default function HomeScreen() {
  const { report } = useFinance();
  const router = useRouter();
  const [challengeDone, setChallengeDone] = useState(false);
  const [showAllInsights, setShowAllInsights] = useState(false);

  const netBalance = report.expenseAnalysis.totalIncome - report.expenseAnalysis.totalExpenses;
  const displayedInsights = showAllInsights ? report.insights : report.insights.slice(0, 1);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* 1. Header Gamificado: Nivel + Barra XP + Racha */}
        <View style={styles.gamifiedHeader}>
          <View style={styles.levelBlock}>
            <View style={styles.levelRow}>
              <Trophy color="#8B5CF6" size={16} />
              <Text style={styles.levelText}>Nvl 4 · Cazador de Ahorros</Text>
            </View>
            <View style={styles.xpTrack}>
              <View style={[styles.xpFill, { width: challengeDone ? '82%' : '68%' }]} />
            </View>
          </View>

          <View style={styles.streakPill}>
            <Flame color="#F59E0B" size={16} fill="#F59E0B" />
            <Text style={styles.streakText}>7 días</Text>
          </View>
        </View>

        {/* 2. Hero Card Renovada (Degradado + Orbes + Glassmorphism) */}
        <View style={styles.heroCard}>
          <View style={StyleSheet.absoluteFill} pointerEvents="none">
            <Svg width="100%" height="100%">
              <Defs>
                <LinearGradient id="heroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <Stop offset="0%" stopColor="#064E3B" />
                  <Stop offset="50%" stopColor="#047857" />
                  <Stop offset="100%" stopColor="#10B981" />
                </LinearGradient>
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" fill="url(#heroGrad)" />
            </Svg>
          </View>
          <View style={styles.heroOrbViolet} pointerEvents="none" />
          <View style={styles.heroOrbLight} pointerEvents="none" />

          <View style={styles.heroTopRow}>
            <View style={styles.greetingPill}>
              <Wallet color="#A7F3D0" size={14} />
              <Text style={styles.greeting}>Tu economía hoy</Text>
            </View>

            <TouchableOpacity
              style={styles.askPill}
              onPress={() => router.push('/(tabs)/coach')}
              activeOpacity={0.85}
              hitSlop={8}
            >
              <Sparkles color="#FDE68A" size={15} />
              <Text style={styles.askPillText}>Ask AI</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.heroLabelRow}>
            <TrendingUp color="rgba(255, 255, 255, 0.72)" size={13} />
            <Text style={styles.heroLabel}>Balance neto disponible</Text>
          </View>
          <View style={styles.balanceRow}>
            <Text style={styles.heroBalance}>
              {netBalance.toLocaleString('es-ES', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{' '}
              <Text style={styles.heroCurrency}>€</Text>
            </Text>
            <View style={styles.statusBadge}>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: netBalance >= 0 ? '#34D399' : '#F59E0B' },
                ]}
              />
              <Text style={styles.statusBadgeText}>
                {netBalance >= 0 ? 'En positivo' : 'Atención'}
              </Text>
            </View>
          </View>

          <View style={styles.pillRow}>
            <View style={styles.glassChip}>
              <View style={[styles.chipIconCircle, { backgroundColor: 'rgba(52, 211, 153, 0.22)' }]}>
                <ArrowDownLeft color="#6EE7B7" size={15} />
              </View>
              <View>
                <Text style={styles.chipLabel}>Ingresos</Text>
                <Text style={styles.chipValue}>
                  {report.expenseAnalysis.totalIncome.toFixed(0)} €
                </Text>
              </View>
            </View>

            <View style={styles.glassChip}>
              <View style={[styles.chipIconCircle, { backgroundColor: 'rgba(245, 158, 11, 0.22)' }]}>
                <ArrowUpRight color="#FCD34D" size={15} />
              </View>
              <View>
                <Text style={styles.chipLabel}>Gastos</Text>
                <Text style={styles.chipValue}>
                  {report.expenseAnalysis.totalExpenses.toFixed(0)} €
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* 3. Módulo Central de Gamificación */}
        <MeditativeSavingsCard savedAmount={report.budgetPlan.totalSaved} />

        {/* 4. Carrusel Horizontal: Meta Principal + Reto Activo */}
        <View style={styles.sectionTitleRow}>
          <Target color="#10B981" size={18} />
          <Text style={styles.sectionHeader}>Tu Progreso y Retos</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={CAROUSEL_CARD_WIDTH + 12}
          decelerationRate="fast"
          contentContainerStyle={styles.carouselContent}
        >
          <View style={[styles.carouselCard, { width: CAROUSEL_CARD_WIDTH }]}>
            <View style={styles.cardTitleRow}>
              <TrendingUp color="#10B981" size={16} />
              <Text style={styles.cardTitle}>Meta Principal</Text>
            </View>
            <SemiCircularGauge
              value={report.budgetPlan.totalSaved}
              maxValue={report.budgetPlan.totalGoalTarget || 1}
              label={`Meta total: ${report.budgetPlan.totalGoalTarget.toFixed(0)} €`}
              sublabel={`Presupuesto usado: ${report.budgetPlan.budgetUsagePercent}%`}
            />
          </View>

          <View style={[styles.carouselCard, styles.challengeCard, { width: CAROUSEL_CARD_WIDTH }]}>
            <View style={styles.challengeBadge}>
              <Zap color="#B45309" size={12} fill="#F59E0B" />
              <Text style={styles.challengeBadgeText}>RETO DEL DÍA · +50 XP</Text>
            </View>
            <Text style={styles.challengeTitle}>Sin gastos hormiga hoy</Text>
            <Text style={styles.challengeDesc}>
              Mantén tus gastos de café y snacks por debajo de 15 € para sumar XP y mantener tu racha.
            </Text>
            <View style={styles.challengeProgressTrack}>
              <View style={[styles.challengeProgressFill, { width: challengeDone ? '100%' : '60%' }]} />
            </View>
            <TouchableOpacity
              style={[styles.challengeBtn, challengeDone && styles.challengeBtnDone]}
              onPress={() => setChallengeDone((prev) => !prev)}
              activeOpacity={0.85}
            >
              <CheckCircle2 color="#FFFFFF" size={16} />
              <Text style={styles.challengeBtnText}>
                {challengeDone ? '¡Reto completado! +50 XP' : 'Marcar como cumplido'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* 5. Insights de los 3 Subagentes (Compacto / Colapsable) */}
        <View style={styles.insightsHeaderRow}>
          <View style={styles.sectionTitleRow}>
            <Svg width={22} height={22} viewBox="0 0 24 24">
              <Defs>
                <RadialGradient id="seedBody" cx="35%" cy="30%" r="70%">
                  <Stop offset="0%" stopColor="#A7F3D0" />
                  <Stop offset="40%" stopColor="#10B981" />
                  <Stop offset="100%" stopColor="#064E3B" />
                </RadialGradient>
                <LinearGradient id="seedHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
                  <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
                  <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </LinearGradient>
              </Defs>
              {/* Sombra suave 3D */}
              <Ellipse cx="12" cy="21" rx="6" ry="1.8" fill="#064E3B" fillOpacity="0.22" />
              {/* Cuerpo de la semilla en 3D */}
              <Path
                d="M12 3C8.5 7 6 11.2 6 14.5C6 18.1 8.7 20.5 12 20.5C15.3 20.5 18 18.1 18 14.5C18 11.2 15.5 7 12 3Z"
                fill="url(#seedBody)"
              />
              {/* Brillo especular 3D */}
              <Ellipse
                cx="9.8"
                cy="12.2"
                rx="1.7"
                ry="3.4"
                transform="rotate(-18 9.8 12.2)"
                fill="url(#seedHighlight)"
              />
            </Svg>
            <Text style={styles.sectionHeader}>Consejo del día</Text>
          </View>
          {report.insights.length > 1 && (
            <TouchableOpacity onPress={() => setShowAllInsights((prev) => !prev)}>
              <Text style={styles.toggleInsightsText}>
                {showAllInsights ? 'Ver menos' : `Ver los ${report.insights.length} insights`}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {displayedInsights.map((item) => (
          <View key={item.id} style={styles.insightCard}>
            <View style={styles.insightBadge}>
              {item.agent === 'expense_analyst' ? (
                <TrendingDown color={colors.primaryDark} size={12} />
              ) : item.agent === 'budget_planner' ? (
                <Target color={colors.primaryDark} size={12} />
              ) : (
                <Sparkles color={colors.primaryDark} size={12} />
              )}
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
  safeArea: { flex: 1, backgroundColor: '#F8FAFC' },
  container: { padding: spacing.md, paddingBottom: spacing.xl },
  gamifiedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  levelBlock: { flex: 1, marginRight: 12 },
  levelRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  levelText: { fontSize: 13, fontWeight: '700', color: '#0F172A' },
  xpTrack: {
    height: 6,
    backgroundColor: '#E2E8F0',
    borderRadius: 999,
    overflow: 'hidden',
  },
  xpFill: { height: '100%', backgroundColor: '#8B5CF6', borderRadius: 999 },
  streakPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  streakText: { fontSize: 13, fontWeight: '800', color: '#B45309' },
  heroCard: {
    backgroundColor: '#064E3B',
    borderRadius: 24,
    padding: 20,
    marginBottom: spacing.sm,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    shadowColor: '#047857',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 8,
  },
  heroOrbViolet: {
    position: 'absolute',
    top: -45,
    right: -35,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(139, 92, 246, 0.22)',
  },
  heroOrbLight: {
    position: 'absolute',
    bottom: -30,
    left: -20,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greetingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  greeting: { color: '#ECFDF5', fontSize: 12, fontWeight: '700' },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  statusBadgeText: { color: '#ECFDF5', fontSize: 11, fontWeight: '600' },
  askPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(139, 92, 246, 0.45)',
    borderWidth: 1,
    borderColor: 'rgba(196, 181, 253, 0.5)',
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
    minHeight: 36,
  },
  askPillText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  heroLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 16,
  },
  heroLabel: {
    color: 'rgba(255, 255, 255, 0.72)',
    fontSize: 12,
    letterSpacing: 0.4,
  },
  heroBalance: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '800',
    letterSpacing: -1,
    marginTop: 2,
    fontVariant: ['tabular-nums'],
  },
  heroCurrency: {
    fontSize: 24,
    fontWeight: '700',
    color: '#A7F3D0',
  },
  pillRow: { flexDirection: 'row', gap: 10, marginTop: 16 },
  glassChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    borderRadius: 16,
    padding: 12,
  },
  chipIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipLabel: { fontSize: 11, color: 'rgba(255, 255, 255, 0.78)' },
  chipValue: { fontSize: 16, fontWeight: '700', color: '#FFFFFF', fontVariant: ['tabular-nums'] },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: spacing.sm,
  },
  sectionHeader: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  carouselContent: { gap: 12, paddingRight: spacing.md, marginBottom: spacing.lg },
  carouselCard: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...shadows.card,
  },
  cardTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  challengeCard: { justifyContent: 'space-between' },
  challengeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  challengeBadgeText: { fontSize: 10, fontWeight: '800', color: '#B45309', letterSpacing: 0.6 },
  challengeTitle: { fontSize: 18, fontWeight: '800', color: '#0F172A', marginTop: 10 },
  challengeDesc: { fontSize: 13, color: '#64748B', lineHeight: 19, marginTop: 6 },
  challengeProgressTrack: {
    height: 8,
    backgroundColor: '#F1F5F9',
    borderRadius: 999,
    marginTop: 14,
    overflow: 'hidden',
  },
  challengeProgressFill: { height: '100%', backgroundColor: '#10B981', borderRadius: 999 },
  challengeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#10B981',
    paddingVertical: 12,
    borderRadius: 14,
    marginTop: 14,
  },
  challengeBtnDone: { backgroundColor: '#059669' },
  challengeBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  insightsHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleInsightsText: { fontSize: 13, fontWeight: '700', color: '#8B5CF6', marginBottom: spacing.sm },
  insightCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...shadows.card,
  },
  insightBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
    marginBottom: 6,
  },
  insightBadgeText: { color: colors.primaryDark, fontSize: 11, fontWeight: '700' },
  insightTitle: { fontSize: 15, fontWeight: '700', color: '#0F172A' },
  insightMessage: { fontSize: 13, color: '#64748B', marginTop: 4, lineHeight: 18 },
});
