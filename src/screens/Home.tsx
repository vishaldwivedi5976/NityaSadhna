import React, { useEffect, useState } from "react";
import { View, Image, useWindowDimensions } from "react-native";
import { DailyBanner } from "../components/DailyBanner";
import { getMandir } from "../data/mandir";
import Svg, { Circle } from "react-native-svg";
import { deities, meditations, pictures, week, aartis } from "../data/catalog";
import { useStore } from "../services/state";
import { useNav } from "../services/routes";
import {
  C,
  Txt,
  Tap,
  Heading,
  Entry,
  GoldenArrow,
  panel,
  row,
} from "../components/UI";
import { Corners, Icon } from "../components/Art";
export function useToday() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);
  return now;
}
const practiceCards = [
  {
    tab: "jap",
    hi: "मंत्र जप",
    en: "Mantra Jap",
    sub: "मंत्र और जप माला",
    subEn: "Mantras & jap counter",
  },
  {
    tab: "aarti",
    hi: "आरती संग्रह",
    en: "Aarti Sangrah",
    sub: "आरती पाठ और वंदना",
    subEn: "Aartis & invocations",
  },
  {
    tab: "dhyan",
    hi: "ध्यान साधना",
    en: "Dhyan",
    sub: "ध्यान और श्वास अभ्यास",
    subEn: "Meditation & breathing",
  },
] as const;
export function Calendar({
  onSelect,
  selected,
}: {
  onSelect: (n: number) => void;
  selected: number;
}) {
  const { lang, t } = useStore();
  const now = useToday();
  const { width, fontScale } = useWindowDimensions();
  const compact = width / Math.max(1, fontScale) < 680;
  const abbreviate = lang === "en" && width / Math.max(1, fontScale) < 420;
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      {[1, 2, 3, 4, 5, 6, 0].map((i) => (
        <Tap
          key={i}
          label={week[i].name[lang] + ", " + deities[week[i].id].name[lang]}
          onPress={() => onSelect(i)}
          selected={i === selected}
          style={[
            panel,
            {
              flexBasis: compact ? "22%" : 0,
              flexGrow: 1,
              alignItems: "center",
              paddingVertical: 12,
              paddingHorizontal: 3,
              gap: 2,
              backgroundColor: i === selected ? "#f9ebcc" : C.paper,
            },
          ]}
        >
          <Corners ornate />
          <Image
            source={deities[week[i].id].image}
            resizeMode="contain"
            style={{ height: 42, width: 42, borderRadius: 21 }}
          />
          <Txt size={compact ? 12 : 14} bold style={{ textAlign: "center" }}>
            {abbreviate ? week[i].name.en.slice(0, 3) : week[i].name[lang]}
          </Txt>
          <Txt size={12} color={C.muted} style={{ textAlign: "center" }}>
            {i === now.getDay()
              ? t("आज", "Today")
              : deities[week[i].id].short[lang]}
          </Txt>
        </Tap>
      ))}
    </View>
  );
}
export function Home() {
  const { lang, t, data } = useStore(),
    { go, select } = useNav(),
    now = useToday();
  const { width, fontScale } = useWindowDimensions(),
    mobile = width / Math.max(1, fontScale) < 840,
    compact = width < 460;
  const today = now.getDay(),
    [offset, setOffset] = useState(0),
    index = (today + offset + 7) % 7,
    day = week[index],
    d = deities[day.id];
  const med = meditations.find((x) => x.id === day.dhyan)!,
    aarti = aartis.find((x) => x.id === d.id)!;
  const primary = Object.values(deities).slice(0, mobile ? 7 : 9);
  const wrapPortraits = width / Math.max(1, fontScale) < 670;
  const portraitSize = width < 360 ? 50 : mobile ? 58 : 70;
  const name = data.settings.name.trim();
  const { deity, backdrop } = getMandir(data.mandir);
  return (
    <View style={{ gap: mobile ? 16 : 22 }}>
      <View>
        <View
          style={[
            row,
            { justifyContent: "space-between", gap: 8, flexWrap: "wrap" },
          ]}
        >
          <View style={[row, { maxWidth: "100%", gap: 8 }]}>
            <Txt
              inline
              serif
              lines={name ? undefined : 1}
              size={mobile ? 24 : 32}
              style={{ flexShrink: 1 }}
            >
              {t("नमस्ते", "Namaste")}, {name || t("साधक", "Sadhak")}
            </Txt>
            <Icon name="sun" size={mobile ? 19 : 25} color="#ba7d28" />
          </View>
          <Tap
            onPress={() => go("calendar")}
            style={[
              row,
              {
                gap: 6,
                paddingHorizontal: 10,
                minHeight: 40,
                maxWidth: "100%",
                borderRadius: 20,
                borderWidth: 1,
                borderColor: C.line,
                backgroundColor: "#f8efdc",
              },
            ]}
          >
            <Icon name="cal" size={16} color={C.orange} />
            <Txt size={13} color="#775128" lines={1} style={{ flexShrink: 1 }}>
              {now.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
                weekday: compact ? "short" : "long",
                day: "numeric",
                month: width < 360 ? "short" : "long",
              })}
            </Txt>
          </Tap>
        </View>
        <Txt size={mobile ? 14 : 15} color={C.muted}>
          {t(
            "आज की भक्ति में आपका स्वागत है।",
            "Welcome to your daily devotional practice.",
          )}
        </Txt>
      </View>
      <View>
        <DailyBanner index={index} today={offset === 0} />
        <View style={[row, { justifyContent: "center" }]}>
          {week.map((w, i) => (
            <Tap
              key={w.id}
              label={w.name[lang]}
              selected={index === i}
              onPress={() => setOffset((i - today + 7) % 7)}
              style={{
                width: "14%",
                maxWidth: 44,
                height: 44,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <View
                style={{
                  width: i === index ? 20 : 6,
                  height: 6,
                  borderRadius: 4,
                  backgroundColor: i === index ? "#955529" : "#d6c3a5",
                }}
              />
            </Tap>
          ))}
        </View>
        <Heading title={t("साधना के पथ", "Paths of devotion")} />
        <Tap
          label={t("अपना मंदिर", "My Mandir")}
          onPress={() => select("mandir")}
          style={[panel, row, { padding: 11, gap: 13, marginBottom: 12 }]}
        >
          <View style={{ alignItems: "center", justifyContent: "center" }}>
            <Image
              source={backdrop.image}
              style={{ width: 66, height: 66, borderRadius: 10 }}
            />
            <Image
              source={deity.image}
              style={{
                position: "absolute",
                width: 40,
                height: 40,
                borderRadius: 20,
                borderWidth: 1,
                borderColor: C.gold,
              }}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Txt serif size={19}>
              {t("अपना मंदिर", "My Mandir")}
            </Txt>
            <Txt size={13} color={C.muted}>
              {data.mandir
                ? deity.name[lang] +
                  t(
                    " · फूल चढ़ाएँ और आरती करें",
                    " · Offer flowers and perform aarti",
                  )
                : t(
                    "इष्ट देवता चुनें, फूल चढ़ाएँ और आरती करें",
                    "Choose your deity, offer flowers and perform aarti",
                  )}
            </Txt>
          </View>
          <GoldenArrow />
          <Corners ornate />
        </Tap>
        <View style={{ flexDirection: mobile ? "column" : "row", gap: 12 }}>
          {practiceCards.map((p) => (
            <View key={p.tab} style={{ flex: mobile ? undefined : 1 }}>
              <Entry
                portrait
                image={pictures[p.tab]}
                title={t(p.hi, p.en)}
                subtitle={t(p.sub, p.subEn)}
                onPress={() => select(p.tab)}
              />
            </View>
          ))}
        </View>
      </View>
      <View>
        <Heading
          title={t("देव दर्शन", "Deity darshan")}
          action={t("सभी देखें", "View all")}
          onAction={() => go("deities")}
        />
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: wrapPortraits ? "center" : "space-between",
            rowGap: 12,
          }}
        >
          {primary.map((x) => (
            <Tap
              key={x.id}
              onPress={() => go("deity", x.id)}
              style={{
                alignItems: "center",
                gap: 5,
                width: wrapPortraits ? "25%" : undefined,
              }}
            >
              <View
                style={{
                  padding: 3,
                  borderRadius: 55,
                  borderWidth: 1,
                  borderColor: "#cc9c4b",
                }}
              >
                <Image
                  source={x.image}
                  resizeMode="contain"
                  style={{
                    width: portraitSize,
                    height: portraitSize,
                    borderRadius: portraitSize / 2,
                  }}
                />
                <View
                  pointerEvents="none"
                  style={{ position: "absolute", top: -1, left: -1 }}
                >
                  <Svg
                    width={portraitSize + 8}
                    height={portraitSize + 8}
                    viewBox="0 0 64 64"
                  >
                    <Circle
                      cx={32}
                      cy={32}
                      r={30.5}
                      fill="none"
                      stroke="#b68033"
                      strokeWidth={1.2}
                      strokeDasharray="1 3"
                    />
                  </Svg>
                </View>
              </View>
              <Txt
                size={width < 360 ? 12 : 14}
                bold
                style={{ textAlign: "center" }}
              >
                {x.short[lang]}
              </Txt>
            </Tap>
          ))}
        </View>
      </View>
      <View>
        <Heading
          title={
            offset === 0 ? t("आज की साधना", "Today’s practice") : day.name[lang]
          }
        />
        <View style={{ flexDirection: mobile ? "column" : "row", gap: 12 }}>
          <View style={{ flex: mobile ? undefined : 1 }}>
            <Entry
              portrait
              lotus
              image={pictures.aarti}
              title={aarti[lang]}
              subtitle={t("दिन की आरती", "Aarti of the day")}
              onPress={() => go("lyrics", d.id)}
            />
          </View>
          <View style={{ flex: mobile ? undefined : 1 }}>
            <Entry
              portrait
              image={pictures.dhyan}
              title={med.name[lang]}
              subtitle={t(
                "अनुशंसित ध्यान · ५ मिनट",
                "Recommended meditation · 5 min",
              )}
              onPress={() => go("meditation", med.id)}
            />
          </View>
        </View>
      </View>
      <View>
        <Heading title={t("साप्ताहिक भक्ति", "Weekly devotion")} />
        <Calendar selected={index} onSelect={(i) => go("deity", week[i].id)} />
      </View>
      <View style={[panel, row, { padding: 17, gap: 14, borderColor: C.gold }]}>
        <Corners ornate />
        <Icon name="book" color={C.orange} />
        <View style={{ flex: 1 }}>
          <Txt bold>{t("भक्ति परिचय", "Devotional insight")}</Txt>
          <Txt size={14} color={C.muted}>
            {d.intro[lang]}
          </Txt>
        </View>
      </View>
    </View>
  );
}
