import { useEffect } from "react";
import { View } from "react-native";
import Animated, {
    Easing,
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withRepeat,
    withSequence,
    withTiming,
} from "react-native-reanimated";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";
import { colors } from "../../constants/theme";

const GLOW_SIZE = 360;
const HOLD_MS = 1400; // how long the finished logo stays before leaving

type Props = { onFinish: () => void };

export default function AnimatedSplash({ onFinish }: Props) {
  const screenOpacity = useSharedValue(1);

  const glowOpacity = useSharedValue(0);
  const glowScale = useSharedValue(0.6);

  const textOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(14);
  const textScale = useSharedValue(0.94);

  useEffect(() => {
    const ease = Easing.out(Easing.cubic);

    // 1) Glow blooms in, then breathes softly
    glowOpacity.value = withTiming(1, { duration: 900, easing: ease });
    glowScale.value = withSequence(
      withTiming(1, { duration: 1000, easing: ease }),
      withRepeat(
        withSequence(
          withTiming(1.08, {
            duration: 1400,
            easing: Easing.inOut(Easing.sin),
          }),
          withTiming(1, { duration: 1400, easing: Easing.inOut(Easing.sin) }),
        ),
        -1,
      ),
    );

    // 2) Wordmark rises + fades in slightly after the glow starts
    textOpacity.value = withDelay(
      250,
      withTiming(1, { duration: 800, easing: ease }),
    );
    textTranslateY.value = withDelay(
      250,
      withTiming(0, { duration: 800, easing: ease }),
    );
    textScale.value = withDelay(
      250,
      withTiming(1, { duration: 900, easing: ease }),
    );

    // 3) Whole screen fades out, then we hand over to navigation
    screenOpacity.value = withDelay(
      250 + 900 + HOLD_MS,
      withTiming(
        0,
        { duration: 400, easing: Easing.in(Easing.quad) },
        (finished) => {
          if (finished) runOnJS(onFinish)();
        },
      ),
    );
  }, []);

  // Animated values stay in style; everything static is Tailwind classes
  const screenStyle = useAnimatedStyle(() => ({
    opacity: screenOpacity.value,
  }));
  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
    transform: [{ scale: glowScale.value }],
  }));
  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [
      { translateY: textTranslateY.value },
      { scale: textScale.value },
    ],
  }));

  return (
    <Animated.View className="flex-1 bg-brand" style={screenStyle}>
      <View className="flex-1 items-center justify-center">
        {/* Radial glow behind the wordmark */}
        <Animated.View
          className="absolute"
          style={[{ width: GLOW_SIZE, height: GLOW_SIZE }, glowStyle]}
          pointerEvents="none"
        >
          <Svg width={GLOW_SIZE} height={GLOW_SIZE}>
            <Defs>
              <RadialGradient id="glow" cx="50%" cy="50%" r="50%">
                <Stop offset="0%" stopColor={colors.glow} stopOpacity={0.85} />
                <Stop offset="45%" stopColor={colors.glow} stopOpacity={0.3} />
                <Stop offset="100%" stopColor={colors.glow} stopOpacity={0} />
              </RadialGradient>
            </Defs>
            <Rect width={GLOW_SIZE} height={GLOW_SIZE} fill="url(#glow)" />
          </Svg>
        </Animated.View>

        <Animated.Text
          className="text-[40px] font-bold tracking-wide text-wordmark"
          style={textStyle}
        >
          Brees
        </Animated.Text>
      </View>
    </Animated.View>
  );
}
