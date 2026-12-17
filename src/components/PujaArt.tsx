import React, { useEffect, useRef } from "react";
import { Animated, Easing, Image, Platform, View } from "react-native";
import Svg, {
  Circle,
  Defs,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from "react-native-svg";
import { Mandala } from "./Art";
import { LinearGradient } from "expo-linear-gradient";
import { fill } from "./UI";

const offerings = {
  flowers: require("../../assets/mandir/flowers.webp"),
  diya: require("../../assets/mandir/diya.webp"),
  incense: require("../../assets/mandir/incense.webp"),
  bell: require("../../assets/mandir/bell.webp"),
  shankh: require("../../assets/mandir/shankh.webp"),
  prasad: require("../../assets/mandir/prasad.webp"),
  aarti: require("../../assets/mandir/aarti.webp"),
  mala: require("../../assets/mandir/mala.webp"),
};
export type Offering = keyof typeof offerings;
const blooms = [
  require("../../assets/mandir/rose.webp"),
  require("../../assets/mandir/marigold.webp"),
  require("../../assets/mandir/lotus.webp"),
  require("../../assets/mandir/mogra.webp"),
  require("../../assets/mandir/hibiscus.webp"),
  require("../../assets/mandir/chrysanthemum.webp"),
  require("../../assets/mandir/water-lily.webp"),
];
const native = Platform.OS !== "web";

export function PujaIcon({
  kind,
  size,
  active = false,
}: {
  kind: Offering;
  size: number;
  active?: boolean;
}) {
  const icon = (
    <Image
      accessible={false}
      source={offerings[kind]}
      style={{ height: size, width: size }}
    />
  );
  if (kind === "incense") {
    // The holder artwork contains three sticks. Fill the gaps on either side of the center stick.
    return (
      <View style={{ width: size, height: size }}>
        {icon}
        <Svg
          width={size}
          height={size}
          viewBox="0 0 300 300"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <Path
            d="M133 205 L108 37 M164 205 L192 37"
            stroke="#502508"
            strokeWidth={9}
          />
          <Path
            d="M131 205 L106 37 M162 205 L190 37"
            stroke="#ac6935"
            strokeWidth={2}
          />
          {[72, 108, 154, 192, 228].map((x, i) => {
            const y = [54, 37, 33, 37, 54][i];
            return (
              <React.Fragment key={x}>
                {active && (
                  <Circle cx={x} cy={y} r={13} fill="#ff6200" opacity={0.36} />
                )}
                <Circle
                  cx={x}
                  cy={y}
                  r={5}
                  fill={active ? "#ffde79" : "#744020"}
                />
              </React.Fragment>
            );
          })}
        </Svg>
      </View>
    );
  }
  return active && kind === "bell" ? <Ringing>{icon}</Ringing> : icon;
}

function Ringing({ children }: { children: React.ReactNode }) {
  const phase = useMotion(620);
  return (
    <Animated.View
      style={{
        transform: [
          {
            rotate: phase.interpolate({
              inputRange: [0, 0.25, 0.75, 1],
              outputRange: ["0deg", "-16deg", "16deg", "0deg"],
            }),
          },
        ],
      }}
    >
      {children}
    </Animated.View>
  );
}

function useMotion(duration: number, repeat = true) {
  const phase = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const animation = Animated.timing(phase, {
      toValue: 1,
      duration,
      easing: Easing.linear,
      useNativeDriver: native,
      isInteraction: false,
    });
    const run = repeat ? Animated.loop(animation) : animation;
    run.start();
    return () => run.stop();
  }, [duration, repeat, phase]);
  return phase;
}

function Smoke({ size }: { size: number }) {
  const phase = useMotion(2500);
  return (
    <Animated.View
      style={{
        position: "absolute",
        bottom: size * 0.15,
        left: size * 0.015,
        opacity: phase.interpolate({
          inputRange: [0, 0.3, 0.7, 1],
          outputRange: [0, 0.48, 0.3, 0],
        }),
        transform: [{ translateY: Animated.multiply(phase, -size * 0.12) }],
      }}
    >
      <Svg height={size * 0.21} width={size * 0.13} viewBox="0 0 45 75">
        <Path
          d="M20 75 C56 48 -18 49 22 2 M31 71 C58 42 7 40 32 15"
          stroke="#fff7e5"
          strokeWidth={1.6}
          fill="none"
        />
      </Svg>
    </Animated.View>
  );
}

function Diya({ size }: { size: number }) {
  const phase = useMotion(1140);
  return (
    <View>
      <Animated.View
        style={{
          position: "absolute",
          left: -size * 0.27,
          top: -size * 0.55,
          opacity: phase.interpolate({
            inputRange: [0, 0.25, 0.46, 0.7, 1],
            outputRange: [0.55, 0.8, 0.5, 0.9, 0.55],
          }),
        }}
      >
        <Glow size={size * 1.6} />
      </Animated.View>
      <PujaIcon kind="diya" size={size} />
    </View>
  );
}
function Glow({ size }: { size: number }) {
  const id = "glow" + React.useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <Svg width={size} height={size}>
      <Defs>
        <RadialGradient id={id} cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0%" stopColor="#fff2a2" stopOpacity={0.95} />
          <Stop offset="38%" stopColor="#ffb21c" stopOpacity={0.51} />
          <Stop offset="100%" stopColor="#ff871c" stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Rect width={size} height={size} fill={`url(#${id})`} />
    </Svg>
  );
}

function Flowers({
  size,
  height,
  count,
}: {
  size: number;
  height: number;
  count: number;
}) {
  const phase = useMotion(1800, false);
  const firstBloom = Math.max(0, count - 3) * 5;
  return (
    <>
      {Array.from({ length: Math.min(count * 5, 15) }, (_, i) => {
        const x = ((i * 7) % 15) / 15;
        const start = (i % 5) * 0.075;
        const diameter = size * (0.075 + 0.013 * (i % 3));
        return (
          <Animated.Image
            key={i}
            source={blooms[(firstBloom + i) % blooms.length]}
            style={{
              position: "absolute",
              width: diameter,
              height: diameter,
              left: size * (0.185 + 0.56 * x),
              bottom: height * (0.059 + 0.018 * (i % 3)),
              transform: [
                {
                  translateY: phase.interpolate({
                    inputRange: [start, 0.59 + start, 0.7 + start],
                    outputRange: [-height, 0, 0],
                    extrapolate: "clamp",
                  }),
                },
                {
                  rotate: phase.interpolate({
                    inputRange: [0, 1],
                    outputRange: ["0deg", i % 2 ? "350deg" : "-350deg"],
                  }),
                },
              ],
            }}
          />
        );
      })}
    </>
  );
}

export const aartiDuration = 12000;
function AartiTray({ size, height }: { size: number; height: number }) {
  const phase = useMotion(aartiDuration, false);
  // Keep the whole lamp in the lower half, even in a short shrine.
  const lamp = Math.min(size * 0.23, height * 0.2);
  const radius = height * 0.135;
  // Three clockwise rounds without tilting the lamp.
  const steps = Array.from({ length: 97 }, (_, i) => i / 96);
  const axis = (fn: (angle: number) => number) =>
    phase.interpolate({
      inputRange: steps,
      outputRange: steps.map(
        (f) => radius * fn(6 * Math.PI * f + Math.PI / 2),
      ),
    });
  return (
    <Animated.View
      style={{
        position: "absolute",
        left: (size - lamp) / 2,
        top: height * 0.705 - lamp / 2,
        transform: [
          { translateX: axis(Math.cos) },
          { translateY: axis(Math.sin) },
        ],
      }}
    >
      <View style={[fill, { top: -0.19 * lamp }]}>
        <Glow size={lamp} />
      </View>
      <PujaIcon kind="aarti" size={lamp} />
    </Animated.View>
  );
}

function Prasad({ size }: { size: number }) {
  const phase = useMotion(650, false);
  return (
    <Animated.Image
      source={offerings.prasad}
      style={{
        position: "absolute",
        bottom: size * 0.047,
        left: size * 0.38,
        width: size * 0.24,
        height: size * 0.24,
        transform: [
          {
            translateY: phase.interpolate({
              inputRange: [0, 0.65, 1],
              outputRange: [size * 0.3, -size * 0.01, 0],
            }),
          },
        ],
      }}
    />
  );
}

export const Shrine = React.memo(function Shrine({
  portrait,
  backdrop,
  size,
  height,
  flowers,
  diya,
  incense,
  aarti,
  prasad,
}: {
  portrait: number;
  backdrop: number;
  size: number;
  height: number;
  flowers: number;
  diya: boolean;
  incense: boolean;
  aarti: boolean;
  prasad: number;
}) {
  const diameter = Math.min(size * 0.685, height * 0.62);
  return (
    <View
      pointerEvents="none"
      style={{
        width: size,
        height,
        overflow: "hidden",
        borderRadius: 19,
        backgroundColor: "#471b20",
      }}
    >
      <Image
        source={backdrop}
        resizeMode="stretch"
        style={{ width: size, height }}
      />
      <View
        style={[
          fill,
          {
            alignItems: "center",
            justifyContent: "center",
            bottom: height * 0.055,
          },
        ]}
      >
        <Mandala size={diameter * 1.22} color="#ffe499" />
        <View
          style={{
            position: "absolute",
            backgroundColor: "#521302",
            borderRadius: size,
            padding: 3,
            borderWidth: 2,
            borderColor: "#ffe6a2",
          }}
        >
          <Image
            source={portrait}
            style={{
              width: diameter,
              height: diameter,
              borderRadius: size,
              borderWidth: 2,
              borderColor: "#d59845",
            }}
          />
        </View>
      </View>
      <LinearGradient
        colors={["transparent", "#51140044", "transparent"]}
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: height * 0.18,
        }}
      />
      <View
        style={{
          position: "absolute",
          bottom: height * 0.066,
          left: size * 0.049,
        }}
      >
        {incense && <Smoke size={size} />}
        <PujaIcon kind="incense" size={size * 0.19} active={incense} />
      </View>
      <View
        style={{
          position: "absolute",
          bottom: height * 0.062,
          right: size * 0.042,
        }}
      >
        {diya ? (
          <Diya size={size * 0.205} />
        ) : (
          <PujaIcon kind="bell" size={size * 0.168} />
        )}
      </View>
      {flowers > 0 && (
        <Flowers key={flowers} size={size} count={flowers} height={height} />
      )}
      {prasad > 0 && <Prasad key={prasad} size={size} />}
      {aarti && <AartiTray size={size} height={height} />}
    </View>
  );
});
