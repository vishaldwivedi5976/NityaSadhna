import React, { useEffect, useRef, useState } from "react";
import {
  AppState,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { portraits, backdrops, getMandir } from "../data/mandir";
import { LinearGradient } from "expo-linear-gradient";
import { useNav } from "../services/routes";
import { useStore } from "../services/state";
import { usePlayer, usePlayerStatus } from "../services/player";
import { C, Tap, Txt, row } from "../components/UI";
import { Corners, Icon, Mandala } from "../components/Art";
import {
  PujaIcon,
  Shrine,
  aartiDuration,
  type Offering,
} from "../components/PujaArt";

function SectionTitle({ children }: { children: string }) {
  return (
    <View
      style={[
        row,
        { gap: 7, marginHorizontal: 4, marginTop: 5, marginBottom: 3 },
      ]}
    >
      <Icon name="lotus" size={16} color="#a56017" />
      <Txt serif inline size={16} style={{ flexShrink: 1 }}>
        {children}
      </Txt>
      <View style={{ flex: 1, height: 1, backgroundColor: "#cb924e" }} />
      <Icon name="lotus" size={16} color="#a56017" />
    </View>
  );
}

function Customize({
  deity,
  backdrop,
  close,
}: {
  deity: string;
  backdrop: string;
  close: () => void;
}) {
  const { lang, t, update } = useStore();
  const [chosen, setChosen] = useState(deity);
  const [scene, setScene] = useState(backdrop);
  const insets = useSafeAreaInsets();
  const { width, height, fontScale } = useWindowDimensions();
  const short = height - insets.top - insets.bottom < 530;
  const available = Math.min(560, width - insets.left - insets.right - 20);
  const confirm = t("मंदिर में विराजित करें", "Set up my Mandir");
  function grid(
    items: typeof backdrops,
    selected: string,
    select: (id: string) => void,
    isScene = false,
  ) {
    const columns = Math.max(
      1,
      Math.min(
        isScene ? 3 : 4,
        Math.floor((available - 16) / ((isScene ? 93 : 79) * fontScale)),
      ),
    );
    return (
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {items.map((item) => {
          const active = selected === item.id;
          return (
            <View
              key={item.id}
              style={{ width: `${100 / columns}%`, padding: 4 }}
            >
              <Tap
                label={item.name[lang]}
                selected={active}
                onPress={() => select(item.id)}
                style={{
                  flexGrow: 1,
                  borderRadius: 11,
                  borderWidth: 1.5,
                  borderColor: active ? "#ffb324" : "#b97d32",
                  backgroundColor: active
                    ? "#ffcf64"
                    : isScene
                      ? "#dfbf93"
                      : "#39190e",
                  ...(active && {
                    shadowColor: "#e78b00",
                    shadowRadius: 5,
                    shadowOpacity: 0.75,
                    shadowOffset: { width: 0, height: 1 },
                    elevation: 5,
                  }),
                }}
              >
                <View
                  style={{ borderRadius: 9, overflow: "hidden", flexGrow: 1 }}
                >
                  <View style={{ width: "100%", aspectRatio: 1 }}>
                    <Image
                      source={item.image}
                      style={{
                        position: "absolute",
                        width: "100%",
                        height: "100%",
                      }}
                    />
                  </View>
                  <LinearGradient
                    colors={
                      active
                        ? ["#ffe29a", "#e59b30", "#ffe493"]
                        : isScene
                          ? ["#f5dfbf", "#dfbf93"]
                          : ["#522917", "#2d110b"]
                    }
                    style={{
                      flexGrow: 1,
                      justifyContent: "center",
                      paddingVertical: isScene ? 3 : 2,
                      paddingHorizontal: 1,
                    }}
                  >
                    <Txt
                      size={isScene ? 14 : 12}
                      bold
                      color={isScene || active ? "#411b0b" : "#fff6dc"}
                      style={{ textAlign: "center", width: "100%" }}
                    >
                      {item.name[lang]}
                    </Txt>
                  </LinearGradient>
                </View>
                {active && (
                  <View
                    style={{
                      position: "absolute",
                      right: 3,
                      top: 3,
                      borderRadius: 14,
                      backgroundColor: "#481b0a",
                      borderWidth: 1,
                      borderColor: "#ffdc85",
                      padding: 2,
                    }}
                  >
                    <Icon name="check" color="white" size={15} />
                  </View>
                )}
              </Tap>
            </View>
          );
        })}
      </View>
    );
  }
  return (
    <Modal transparent animationType="fade" onRequestClose={close}>
      <LinearGradient
        colors={["#260b04", "#62300e", "#301006"]}
        style={{
          flex: 1,
          alignItems: "center",
          paddingTop: insets.top,
          paddingBottom: insets.bottom + 5,
        }}
      >
        <View
          pointerEvents="none"
          style={{ position: "absolute", top: -72, right: -12, opacity: 0.18 }}
        >
          <Mandala size={228} />
        </View>
        <View
          style={[
            row,
            {
              width: available,
              minHeight: short ? 46 : 65,
              gap: 9,
              paddingHorizontal: 5,
            },
          ]}
        >
          <Image
            source={require("../../assets/brand-mark.png")}
            style={{ width: 39, height: 39, borderRadius: 7 }}
          />
          <View style={{ flex: 1 }}>
            <Txt
              serif
              lines={1}
              size={21}
              color="#ffe5ac"
              style={{ lineHeight: 30 }}
            >
              NityaSadhna
            </Txt>
            {!short && (
              <Txt
                size={8}
                lines={1}
                color="#ffda91"
                style={{ letterSpacing: 1 }}
              >
                A JOURNEY OF DEVOTION
              </Txt>
            )}
          </View>
          <Tap
            label={t("बंद करें", "Close")}
            onPress={close}
            style={{
              width: 44,
              height: 44,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <View
              style={{
                width: 34,
                height: 34,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 17,
                borderWidth: 1.5,
                borderColor: "#ffd885",
                backgroundColor: "#421809",
              }}
            >
              <Txt color="#ffedc4" size={22} style={{ lineHeight: 29 }}>
                ×
              </Txt>
            </View>
          </Tap>
        </View>
        <LinearGradient
          colors={["#fff0da", "#fffaf1", "#fff3df"]}
          style={{
            width: available,
            flex: 1,
            maxHeight: 1010,
            paddingHorizontal: 8,
            paddingVertical: 7,
            borderWidth: 2,
            borderRadius: 16,
            borderColor: "#daab60",
          }}
        >
          <Corners ornate />
          <ScrollView
            style={{ flex: 1 }}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 5 }}
          >
            <Txt serif size={23} style={{ textAlign: "center" }}>
              {t("मंदिर सजाएँ", "Customize Mandir")}
            </Txt>
            <Txt color="#955115" size={14} style={{ textAlign: "center" }}>
              {t("अपनी पूजा को दिव्य बनाएँ", "Create your sacred space")}
            </Txt>
            <SectionTitle>{t("पूजा स्थल चुनें", "Choose your shrine")}</SectionTitle>
            {grid(backdrops, scene, setScene, true)}
            <SectionTitle>{t("इष्ट देवता चुनें", "Choose your deity")}</SectionTitle>
            {grid(portraits, chosen, setChosen)}
          </ScrollView>
          <View
            style={{
              alignItems: "center",
              paddingTop: 4,
              borderTopWidth: 1,
              borderColor: "#e5c999",
            }}
          >
            {!short && (
              <Txt size={13} color="#884514" style={{ textAlign: "center" }}>
                {t(
                  "आपकी पसंद याद रखी जाएगी",
                  "Your selection will be remembered",
                )}
              </Txt>
            )}
            <View style={[row, { width: "100%", maxWidth: 324, gap: 6 }]}>
              <Icon name="lotus" color="#b97927" size={19} />
              <Tap
                label={confirm}
                onPress={() => {
                  update((s) => ({
                    ...s,
                    mandir: { deity: chosen, backdrop: scene },
                  }));
                  close();
                }}
                style={{
                  flex: 1,
                  minHeight: 54,
                  justifyContent: "center",
                }}
              >
                <View pointerEvents="none" style={StyleSheet.absoluteFill}>
                  <Image
                    source={require("../../assets/button-maroon.webp")}
                    resizeMode="stretch"
                    style={{ width: "100%", height: "100%" }}
                  />
                </View>
                <Txt
                  serif
                  size={18}
                  color="#fff0bd"
                  style={{
                    width: "100%",
                    textAlign: "center",
                    paddingHorizontal: 14,
                    paddingVertical: 10,
                  }}
                >
                  {confirm}
                </Txt>
              </Tap>
              <Icon name="lotus" color="#b97927" size={19} />
            </View>
          </View>
        </LinearGradient>
      </LinearGradient>
    </Modal>
  );
}

function useSound(source: number, onError: () => void) {
  const player = usePlayer(source);
  const { playing } = usePlayerStatus(player);
  const request = useRef(0);
  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (state !== "active") {
        request.current++;
        player.pause();
      }
    });
    return () => {
      request.current++;
      sub.remove();
    };
  }, [player]);
  return {
    playing,
    stop() {
      request.current++;
      player.pause();
    },
    async play() {
      const id = ++request.current;
      try {
        await player.seekTo(0);
        if (id === request.current) await player.play();
      } catch {
        if (id === request.current) onError();
      }
    },
  };
}

export function Mandir() {
  const { t, lang, data } = useStore();
  const insets = useSafeAreaInsets();
  const { width, height, fontScale } = useWindowDimensions();
  const { deity, backdrop } = getMandir(data.mandir);
  const [customize, setCustomize] = useState(false);
  const [diya, setDiya] = useState(false);
  const [incense, setIncense] = useState(false);
  const [flowers, setFlowers] = useState(0);
  const [aarti, setAarti] = useState(false);
  const [prasad, setPrasad] = useState(0);
  const { go } = useNav();
  const [error, setError] = useState(false);
  const failed = () => setError(true);
  const bell = useSound(require("../../assets/mandir/bell.wav"), failed);
  const conch = useSound(require("../../assets/mandir/shankh.wav"), failed);
  const chimes = useSound(require("../../assets/mandir/aarti.wav"), failed);
  const desktop = width / Math.max(1, fontScale) >= 900;
  const wide =
    width - insets.left - insets.right >= 700 && (width > height || desktop);
  const available = width - insets.left - insets.right - (desktop ? 84 : 16);
  const space = height - insets.top - insets.bottom - (desktop ? 96 : 158);
  const size = wide
    ? Math.min(540, available * 0.52, Math.max(280, space))
    : Math.min(available, 520);
  const diameter = wide
    ? Math.min(80, (available - size - 36) / 4 - 10)
    : Math.min(78, size * 0.185);
  const frameHeight = wide
    ? Math.min(size * 1.2, Math.max(size, space))
    : Math.min(size * 1.32, Math.max(size * 0.94, space - 2 * diameter - 108));
  useEffect(() => {
    if (!aarti) return;
    const timer = setTimeout(() => setAarti(false), aartiDuration);
    const sub = AppState.addEventListener("change", (state) => {
      if (state !== "active") setAarti(false);
    });
    return () => {
      clearTimeout(timer);
      sub.remove();
    };
  }, [aarti]);
  function stop() {
    setAarti(false);
    chimes.stop();
    bell.stop();
    conch.stop();
  }
  const actions: [Offering, string, boolean, () => void][] = [
    ["flowers", t("फूल चढ़ाएँ", "Flowers"), false, () => setFlowers((n) => n + 1)],
    ["diya", t("दीपक", "Diya"), diya, () => setDiya(!diya)],
    ["incense", t("अगरबत्ती", "Incense"), incense, () => setIncense(!incense)],
    ["bell", t("घंटी", "Bell"), bell.playing, () => bell.play()],
    [
      "shankh",
      t("शंख", "Conch"),
      conch.playing,
      () => (conch.playing ? conch.stop() : conch.play()),
    ],
    [
      "prasad",
      t("प्रसाद चढ़ाएँ", "Prasad"),
      prasad > 0,
      () => setPrasad((n) => n + 1),
    ],
    [
      "aarti",
      aarti ? t("आरती रोकें", "Stop aarti") : t("आरती करें", "Aarti"),
      aarti,
      () => {
        if (aarti) {
          stop();
          return;
        }
        setAarti(true);
        void chimes.play();
      },
    ],
    [
      "mala",
      t("माला जप", "Mala Jap"),
      false,
      () => {
        stop();
        go("counter", deity.id);
      },
    ],
  ];
  const floating = {
    backgroundColor: "#42120deb",
    borderColor: "#f9d692",
    borderWidth: 1,
    borderRadius: 24,
    minHeight: 44,
  };
  return (
    <View
      style={{
        alignSelf: "center",
        width: "100%",
        maxWidth: wide ? 1040 : 520,
        flexDirection: wide ? "row" : "column",
        alignItems: "center",
        gap: wide ? 24 : 0,
      }}
    >
      <View style={{ width: size, height: frameHeight }}>
        <Shrine
          size={size}
          height={frameHeight}
          portrait={deity.image}
          backdrop={backdrop.image}
          flowers={flowers}
          diya={diya}
          incense={incense}
          aarti={aarti}
          prasad={prasad}
        />
        <View style={{ ...floating, position: "absolute", right: 9, top: 9 }}>
          <Tap
            label={t("मंदिर सजाएँ", "Customize Mandir")}
            onPress={() => {
              stop();
              setCustomize(true);
            }}
            style={[row, { gap: 5, paddingHorizontal: 12, minHeight: 44 }]}
          >
            <Icon name="settings" color="#ffe0a4" size={17} />
            <Txt inline bold size={14} color="#ffefc7">
              {t("सजाएँ", "Edit")}
            </Txt>
          </Tap>
        </View>
        {(flowers > 0 || diya || incense || prasad > 0 || aarti) && (
          <Tap
            label={t("पूजा फिर से शुरू करें", "Reset offerings")}
            onPress={() => {
              stop();
              setFlowers(0);
              setPrasad(0);
              setIncense(false);
              setDiya(false);
              setError(false);
            }}
            style={[
              floating,
              {
                position: "absolute",
                left: 9,
                top: 9,
                minWidth: 44,
                alignItems: "center",
                justifyContent: "center",
              },
            ]}
          >
            <Icon name="reset" color="#ffe0a4" size={20} />
          </Tap>
        )}
      </View>
      <View
        style={{ width: wide ? undefined : "100%", flex: wide ? 1 : undefined }}
      >
        <View
          style={[
            row,
            {
              justifyContent: "center",
              gap: 12,
              paddingVertical: wide ? 14 : 5,
            },
          ]}
        >
          <Ornament />
          <Txt
            serif
            size={wide ? 26 : 21}
            color={C.maroon}
            style={{ textAlign: "center", flexShrink: 1 }}
            inline
          >
            {deity.name[lang]}
          </Txt>
          <Ornament />
        </View>
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            rowGap: wide ? 20 : 8,
          }}
        >
          {actions.map(([kind, label, active, onPress]) => (
            <Tap
              key={kind}
              label={label}
              selected={active}
              onPress={() => {
                setError(false);
                onPress();
              }}
              style={{
                width: fontScale > 1.4 ? "33.33%" : "25%",
                alignItems: "center",
                gap: 4,
              }}
            >
              <LinearGradient
                colors={
                  active
                    ? ["#fff3af", "#ffc156", "#aa520e"]
                    : ["#ffe7b4", "#e0a954", "#fff1ce", "#b67c31"]
                }
                style={{
                  borderRadius: diameter,
                  padding: active ? 2.5 : 1.4,
                  width: diameter,
                  height: diameter,
                  elevation: 4,
                  shadowOpacity: 0.22,
                  shadowColor: "#713916",
                  shadowRadius: 4,
                  shadowOffset: { width: 0, height: 3 },
                }}
              >
                <LinearGradient
                  colors={
                    active
                      ? ["#ffe095", "#fff0bf", "#eeb358"]
                      : ["#fffef8", "#fff7e7", "#f7dfbc"]
                  }
                  style={{
                    flex: 1,
                    borderRadius: diameter,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <PujaIcon
                    kind={kind}
                    active={active}
                    size={diameter * 0.83}
                  />
                </LinearGradient>
              </LinearGradient>
              <Txt
                size={width < 360 ? 12 : 14}
                bold
                style={{ width: "100%", textAlign: "center" }}
                color={active ? "#9d3907" : C.maroon}
              >
                {label}
              </Txt>
            </Tap>
          ))}
        </View>
        {error && (
          <Txt color={C.maroon}>
            {t(
              "ध्वनि नहीं चल सकी। फिर प्रयास करें।",
              "Could not play audio. Try again.",
            )}
          </Txt>
        )}
      </View>
      {customize && (
        <Customize
          deity={deity.id}
          backdrop={backdrop.id}
          close={() => setCustomize(false)}
        />
      )}
    </View>
  );
}

function Ornament() {
  return (
    <View style={[row, { gap: 5 }]}>
      <View
        style={{
          width: 6,
          height: 6,
          backgroundColor: "#b87527",
          transform: [{ rotate: "45deg" }],
        }}
      />
      <View style={{ width: 31, height: 1, backgroundColor: "#d1a66c" }} />
      <View
        style={{
          width: 6,
          height: 6,
          backgroundColor: "#b87527",
          transform: [{ rotate: "45deg" }],
        }}
      />
    </View>
  );
}
