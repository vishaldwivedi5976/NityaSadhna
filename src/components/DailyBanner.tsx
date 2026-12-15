import React from "react";
import { Image, View, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { byMantra, deities, pictures, week } from "../data/catalog";
import { useNav } from "../services/routes";
import { useStore } from "../services/state";
import { Corners, Icon, Mandala } from "./Art";
import { Button, Txt, fill, row } from "./UI";

const wine = "#41171c";

function DailyArtwork({ id, compact }: { id: string; compact: boolean }) {
  // The paintings are 2:1. Keep the top edge and scale from the card width,
  // independently of how many lines the translation or font size needs.
  // Vishnu is closer to the centre of the original painting than the others.
  const right = id === "vishnu" ? "-8%" : compact ? "-2%" : 0;
  return (
    <View
      pointerEvents="none"
      style={{
        position: "absolute",
        top: 0,
        right,
        width: compact ? "110%" : "100%",
        maxWidth: 720,
        aspectRatio: 2,
      }}
    >
      <Image
        source={pictures[id + "-hero"]}
        accessible={false}
        resizeMode="contain"
        style={{ width: "100%", height: "100%" }}
      />
      <LinearGradient
        colors={[wine, "#41171cf5", "#41171cce", "#41171c00"]}
        locations={
          id === "vishnu" ? [0, 0.27, 0.39, 0.56] : [0, 0.35, 0.47, 0.65]
        }
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={fill}
      />
      <LinearGradient
        colors={["#41171c00", wine]}
        style={{ ...fill, top: "72%" }}
      />
    </View>
  );
}

export function DailyBanner({
  index,
  today,
}: {
  index: number;
  today: boolean;
}) {
  const { lang, t, data } = useStore();
  const { go } = useNav();
  const { width, fontScale } = useWindowDimensions();
  const day = week[index];
  const mantra = byMantra[day.id];
  const target = data.counters[day.id]?.target ?? mantra.count;
  const compact = width < 600;
  const small = width < 380;
  const stacked = compact && fontScale > 1.25;
  const titleSize = compact
    ? Math.min(34, Math.round(width * (lang === "hi" ? 0.077 : 0.061)))
    : 42;
  return (
    <View
      style={{
        backgroundColor: wine,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: "#ad8043",
        overflow: "hidden",
        justifyContent: "center",
        minHeight: compact ? Math.max(236, width * 0.52) : 330,
      }}
    >
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: 9,
          right: 9,
          bottom: 9,
          left: 9,
          overflow: "hidden",
          borderRadius: 12,
        }}
      >
        <DailyArtwork id={day.id} compact={compact} />
      </View>
      <View
        pointerEvents="none"
        style={{ position: "absolute", left: -105, top: -100, opacity: 0.11 }}
      >
        <Mandala size={285} />
      </View>
      <Corners />
      <View
        style={{
          paddingHorizontal: compact ? (small ? 18 : 22) : 36,
          paddingVertical: compact ? 24 : 32,
          gap: 4,
        }}
      >
        <View style={[row, { gap: 6, marginTop: stacked ? width * 0.47 : 0 }]}>
          <Icon name="sun" size={16} color="#efd08e" />
          <Txt
            inline
            bold
            size={small ? 12 : 13}
            color="#edcc8a"
            style={{ flexShrink: 1 }}
          >
            {today ? t("आज के आराध्य", "Deity of the day") : day.name[lang]}
          </Txt>
        </View>
        <View style={{ width: stacked ? "100%" : "55%", gap: 3 }}>
          <Txt
            serif
            size={titleSize}
            color="#fff2cf"
            style={{ lineHeight: Math.round(titleSize * 1.45) }}
          >
            {deities[day.id].name[lang]}
          </Txt>
          <Txt serif size={compact ? (small ? 16 : 18) : 23} color="#f4cf8e">
            {mantra.text}
          </Txt>
          <Txt size={compact ? 13 : 15} color="#f5dfcc">
            {mantra.meaning[lang]}
          </Txt>
        </View>
        <View style={[row, { gap: 12, marginTop: 12, flexWrap: "wrap" }]}>
          <Button
            light
            onPress={() => go("counter", mantra.id)}
            text={t("जप आरंभ करें", "Start Jap")}
            icon="jap"
          />
          <Txt inline bold size={13} color="#fff0cd">
            {target.toLocaleString(
              lang === "hi" ? "hi-IN-u-nu-deva" : "en-IN",
              { useGrouping: false },
            )}
            {t(" जप", " chants")}
          </Txt>
        </View>
      </View>
    </View>
  );
}
