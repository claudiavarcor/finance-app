import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors } from '../theme/tokens';

interface SemiCircularGaugeProps {
  value: number;
  maxValue: number;
  label: string;
  sublabel: string;
}

export const SemiCircularGauge: React.FC<SemiCircularGaugeProps> = ({
  value,
  maxValue,
  label,
  sublabel,
}) => {
  const size = 220;
  const strokeWidth = 20;
  const radius = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2 + 10;

  const percentage = maxValue > 0 ? Math.min(1, Math.max(0, value / maxValue)) : 0;
  const startAngle = Math.PI;
  const endAngle = 0;
  const currentAngle = startAngle - percentage * Math.PI;

  const polarToCartesian = (angle: number) => ({
    x: cx + radius * Math.cos(angle),
    y: cy - radius * Math.sin(angle),
  });

  const start = polarToCartesian(startAngle);
  const end = polarToCartesian(endAngle);
  const current = polarToCartesian(currentAngle);

  const backgroundPath = `M ${start.x} ${start.y} A ${radius} ${radius} 0 0 1 ${end.x} ${end.y}`;
  const progressPath = `M ${start.x} ${start.y} A ${radius} ${radius} 0 0 1 ${current.x} ${current.y}`;

  return (
    <View style={styles.container}>
      <Svg width={size} height={size / 2 + 30}>
        <Path
          d={backgroundPath}
          stroke={colors.primaryLight}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
        />
        {percentage > 0 && (
          <Path
            d={progressPath}
            stroke={colors.primary}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            fill="none"
          />
        )}
      </Svg>
      <View style={styles.centerText}>
        <Text style={styles.valueText}>{value.toLocaleString('es-ES')} €</Text>
        <Text style={styles.labelText}>{label}</Text>
        <Text style={styles.sublabelText}>{sublabel}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
  },
  centerText: {
    position: 'absolute',
    bottom: 12,
    alignItems: 'center',
  },
  valueText: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
  },
  labelText: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  sublabelText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    marginTop: 4,
  },
});
