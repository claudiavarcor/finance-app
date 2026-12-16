import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';
import { colors, radius, shadows, spacing } from '../theme/tokens';

interface MeditativeSavingsCardProps {
  savedAmount: number;
  /** Días de la semana (L-D) con objetivo de ahorro cumplido */
  weeklyCompleted?: boolean[];
}

const WEEK_DAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const DEFAULT_WEEKLY = [true, true, false, true, true, true, false];
const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril',
  'Mayo', 'Junio', 'Julio', 'Agosto',
  'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

export const MeditativeSavingsCard: React.FC<MeditativeSavingsCardProps> = ({
  savedAmount,
  weeklyCompleted = DEFAULT_WEEKLY,
}) => {
  const piggyFloat = useRef(new Animated.Value(0)).current;
  const coinsFloat = useRef(new Animated.Value(0)).current;
  const [calendarOpen, setCalendarOpen] = useState(false);
  const calendarAnim = useRef(new Animated.Value(0)).current;

  const toggleCalendar = (open: boolean) => {
    if (open) {
      setCalendarOpen(true);
      Animated.timing(calendarAnim, {
        toValue: 1,
        duration: 320,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(calendarAnim, {
        toValue: 0,
        duration: 240,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }).start(() => setCalendarOpen(false));
    }
  };

  useEffect(() => {
    const piggyAnim = Animated.loop(
      Animated.sequence([
        Animated.timing(piggyFloat, {
          toValue: -7,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(piggyFloat, {
          toValue: 0,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    const coinsAnim = Animated.loop(
      Animated.sequence([
        Animated.timing(coinsFloat, {
          toValue: -10,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(coinsFloat, {
          toValue: 0,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    piggyAnim.start();
    coinsAnim.start();

    return () => {
      piggyAnim.stop();
      coinsAnim.stop();
    };
  }, [piggyFloat, coinsFloat]);

  return (
    <View style={styles.card}>
      {/* Fondo tech con degradado y anillos */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Svg width="100%" height={310} viewBox="0 0 340 310">
        <Defs>
          <LinearGradient id="techBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#0B1F1A" />
            <Stop offset="50%" stopColor="#123D30" />
            <Stop offset="100%" stopColor="#1C6B4B" />
          </LinearGradient>

          <RadialGradient id="glow" cx="50%" cy="40%" r="48%">
            <Stop offset="0%" stopColor="#34D399" stopOpacity="0.35" />
            <Stop offset="65%" stopColor="#10B981" stopOpacity="0.1" />
            <Stop offset="100%" stopColor="#0B1F1A" stopOpacity="0" />
          </RadialGradient>
        </Defs>

        <Rect x="0" y="0" width="340" height="310" rx="24" fill="url(#techBg)" />
        <Circle cx="170" cy="120" r="125" fill="url(#glow)" />

        <Circle
          cx="170"
          cy="118"
          r="90"
          stroke="#34D399"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="4 6"
          fill="none"
        />
        <Circle
          cx="170"
          cy="118"
          r="68"
          stroke="#A7F3D0"
          strokeOpacity="0.18"
          strokeWidth="1"
          fill="none"
        />
        </Svg>
      </View>

      {/* Capa flotante: Monedas */}
      <Animated.View
        style={[styles.floatingLayer, { transform: [{ translateY: coinsFloat }] }]}
        pointerEvents="none"
      >
        <Svg width="100%" height={210} viewBox="0 0 340 210">
          <Defs>
            <LinearGradient id="coinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#FEF08A" />
              <Stop offset="50%" stopColor="#FBBF24" />
              <Stop offset="100%" stopColor="#D97706" />
            </LinearGradient>
          </Defs>

          <Circle cx="60" cy="58" r="16" fill="url(#coinGrad)" />
          <Circle cx="60" cy="58" r="12" stroke="#FEF9C3" strokeWidth="1.2" fill="none" />
          <Path
            d="M 60 51 L 60 65 M 56 55 L 64 55 M 56 61 L 64 61"
            stroke="#92400E"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          <Circle cx="280" cy="54" r="14" fill="url(#coinGrad)" />
          <Circle cx="280" cy="54" r="10.5" stroke="#FEF9C3" strokeWidth="1.1" fill="none" />
          <Path d="M 280 48 L 280 60" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />

          <Circle cx="260" cy="112" r="10" fill="url(#coinGrad)" opacity="0.9" />
          <Circle cx="82" cy="116" r="8" fill="url(#coinGrad)" opacity="0.8" />

          {/* Moneda sobre la ranura */}
          <Circle cx="170" cy="46" r="12" fill="url(#coinGrad)" />
          <Circle cx="170" cy="46" r="8.5" stroke="#FEF9C3" strokeWidth="1" fill="none" />
        </Svg>
      </Animated.View>

      {/* Capa flotante: Cerdito más grande */}
      <Animated.View
        style={[styles.floatingLayer, { transform: [{ translateY: piggyFloat }] }]}
        pointerEvents="none"
      >
        <Svg width="100%" height={210} viewBox="0 0 340 210">
          <Defs>
            <LinearGradient id="piggyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#6EE7B7" />
              <Stop offset="55%" stopColor="#2EAD4B" />
              <Stop offset="100%" stopColor="#059669" />
            </LinearGradient>
          </Defs>

          <G transform="translate(170, 124) scale(2.05) translate(-170, -118)">
            {/* Sombra suave */}
            <Ellipse cx="170" cy="166" rx="48" ry="6" fill="#061410" opacity="0.45" />

            {/* Patas traseras y delanteras cortitas */}
            <Rect x="136" y="146" width="14" height="15" rx="7" fill="#047857" />
            <Rect x="166" y="148" width="15" height="16" rx="7" fill="#059669" />
            <Rect x="196" y="142" width="13" height="14" rx="6" fill="#047857" />

            {/* Colita pequeña atrás */}
            <Path
              d="M 218 104 Q 228 96 224 88"
              stroke="#10B981"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />

            {/* Oreja izquierda (atrás) */}
            <Path
              d="M 132 82 Q 118 62 138 66 Q 148 70 148 82 Z"
              fill="#059669"
            />
            <Path
              d="M 134 78 Q 126 68 137 70"
              stroke="#A7F3D0"
              strokeOpacity="0.5"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />

            {/* Cuerpo gordito 3/4 */}
            <Ellipse cx="170" cy="116" rx="52" ry="42" fill="url(#piggyGrad)" />

            {/* Brillo ilustrado superior */}
            <Path
              d="M 138 90 Q 170 74 204 92"
              stroke="#A7F3D0"
              strokeOpacity="0.5"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Ranura de moneda arriba */}
            <Path
              d="M 156 80 L 180 76"
              stroke="#064E3B"
              strokeWidth="4.5"
              strokeLinecap="round"
            />

            {/* Oreja derecha (frente) */}
            <Path
              d="M 164 88 Q 168 68 184 76 Q 190 82 182 94 Z"
              fill="#34D399"
            />
            <Path
              d="M 170 84 Q 173 74 181 79"
              stroke="#ECFDF5"
              strokeOpacity="0.55"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />

            {/* Ojitos pequeños */}
            <Circle cx="128" cy="108" r="2.6" fill="#ECFDF5" />
            <Circle cx="148" cy="112" r="2.6" fill="#ECFDF5" />

            {/* Hocico redondeado mirando abajo-izquierda */}
            <Ellipse cx="126" cy="130" rx="16" ry="13" fill="#34D399" />
            <Ellipse cx="126" cy="130" rx="14" ry="11" stroke="#A7F3D0" strokeOpacity="0.4" strokeWidth="1.5" fill="none" />
            <Circle cx="121" cy="130" r="2.3" fill="#064E3B" />
            <Circle cx="130" cy="132" r="2.3" fill="#064E3B" />
          </G>
        </Svg>
      </Animated.View>

      {/* Etiqueta semitransparente inferior: Texto a la izquierda + Calendario semanal a la derecha */}
      <TouchableOpacity
        style={styles.textOverlay}
        activeOpacity={0.85}
        onPress={() => toggleCalendar(true)}
      >
        <View style={styles.leftInfo}>
          <Text style={styles.label}>DINERO AHORRADO</Text>
          <Text style={styles.amount}>
            {savedAmount.toLocaleString('es-ES', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}{' '}
            €
          </Text>
        </View>

        <View style={styles.calendarRow}>
          {WEEK_DAYS.map((day, idx) => {
            const done = weeklyCompleted[idx];
            return (
              <View key={day} style={styles.dayCol}>
                <Text style={styles.dayLabel}>{day}</Text>
                {done ? (
                  <Svg width={18} height={18} viewBox="0 0 24 24">
                    <Circle cx="12" cy="12" r="10" fill={colors.primary} />
                    <Circle cx="9" cy="10" r="1.3" fill="#FFFFFF" />
                    <Circle cx="15" cy="10" r="1.3" fill="#FFFFFF" />
                    <Path
                      d="M 8.5 14.5 Q 12 17.5 15.5 14.5"
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </Svg>
                ) : (
                  <View style={styles.emptyDot} />
                )}
              </View>
            );
          })}
        </View>
      </TouchableOpacity>

      {calendarOpen && (
        <Animated.View
          style={[
            styles.yearOverlay,
            {
              opacity: calendarAnim,
              transform: [
                {
                  translateY: calendarAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [18, 0],
                  }),
                },
                {
                  scale: calendarAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.97, 1],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={styles.yearHeader}>
            <Text style={styles.yearTitle}>📅 Ahorro anual 2026</Text>
            <TouchableOpacity onPress={() => toggleCalendar(false)} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>Cerrar</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            contentContainerStyle={styles.monthsGrid}
            showsVerticalScrollIndicator={false}
          >
            {MONTHS.map((month, idx) => {
              const completed = idx < 11;
              return (
                <View key={month} style={styles.monthCard}>
                  <Text style={styles.monthName}>{month}</Text>
                  <View style={styles.monthDots}>
                    {[0, 1, 2, 3].map((w) => (
                      <View
                        key={w}
                        style={[
                          styles.monthDot,
                          completed || w < 2 ? styles.monthDotDone : styles.monthDotEmpty,
                        ]}
                      />
                    ))}
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    height: 310,
    borderRadius: radius.lg,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    overflow: 'hidden',
    backgroundColor: '#0B1F1A',
    justifyContent: 'flex-end',
    ...shadows.card,
  },
  floatingLayer: {
    position: 'absolute',
    top: 10,
    left: 0,
    right: 0,
  },
  textOverlay: {
    zIndex: 10,
    width: '92%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(11, 31, 26, 0.58)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.28)',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  leftInfo: {
    alignItems: 'flex-start',
  },
  label: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.1,
    color: '#D1FAE5',
  },
  amount: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 2,
    fontVariant: ['tabular-nums'],
  },
  calendarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dayCol: {
    alignItems: 'center',
    gap: 4,
  },
  dayLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#D1FAE5',
  },
  emptyDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.35)',
  },
  yearOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(11, 31, 26, 0.96)',
    padding: spacing.md,
    zIndex: 20,
  },
  yearHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  yearTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#ECFDF5',
  },
  closeBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(167, 243, 208, 0.35)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  closeBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#A7F3D0',
  },
  monthsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingBottom: 6,
  },
  monthCard: {
    width: '31%',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(167, 243, 208, 0.2)',
    borderRadius: radius.md,
    paddingVertical: 8,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  monthName: {
    fontSize: 11,
    fontWeight: '700',
    color: '#ECFDF5',
    marginBottom: 6,
  },
  monthDots: {
    flexDirection: 'row',
    gap: 4,
  },
  monthDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  monthDotDone: {
    backgroundColor: '#34D399',
  },
  monthDotEmpty: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
});
