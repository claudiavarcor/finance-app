import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Rect, Stop, Text as SvgText } from 'react-native-svg';

interface LoadingSplashProps {
  onFinish: () => void;
}

export function LoadingSplash({ onFinish }: LoadingSplashProps) {
  const spinAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const spinLoop = Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: 1400,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    spinLoop.start();

    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 350,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }).start(() => {
        spinLoop.stop();
        onFinish();
      });
    }, 1800);

    return () => {
      clearTimeout(timer);
      spinLoop.stop();
    };
  }, [spinAnim, fadeAnim, onFinish]);

  const rotateY = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]} pointerEvents="auto">
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient id="splashBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#050505" />
              <Stop offset="55%" stopColor="#062E22" />
              <Stop offset="100%" stopColor="#064E3B" />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#splashBgGrad)" />
        </Svg>
      </View>

      <Animated.View
        style={[
          styles.coinWrapper,
          {
            transform: [{ perspective: 800 }, { rotateY }],
          },
        ]}
      >
        <Svg width={96} height={96} viewBox="0 0 96 96">
          <Defs>
            <LinearGradient id="coinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#34D399" />
              <Stop offset="50%" stopColor="#10B981" />
              <Stop offset="100%" stopColor="#047857" />
            </LinearGradient>
          </Defs>
          <Circle cx="48" cy="48" r="44" fill="url(#coinGrad)" stroke="#A7F3D0" strokeWidth="3" />
          <Circle cx="48" cy="48" r="35" fill="none" stroke="#064E3B" strokeWidth="2" strokeOpacity="0.45" />
          <SvgText
            x="48"
            y="60"
            textAnchor="middle"
            fontSize="38"
            fontWeight="bold"
            fill="#022C22"
          >
            €
          </SvgText>
        </Svg>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#050505',
  },
  coinWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
