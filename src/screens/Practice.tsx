import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Animated,
  Platform,
  Image,
  useWindowDimensions,
  AccessibilityInfo,
} from "react-native";
import Svg, { Circle } from "react-native-svg";
import { findPortrait } from "../data/mandir";
import { useChant } from "../services/useChant";
import * as Speech from "expo-speech";
import { setAudioModeAsync } from "expo-audio";
import { usePlayer } from "../services/player";
import {
  byMantra,
  durations,
  meditations,
  targets,
} from "../data/catalog";
import { blankCounter, dateKey, useStore } from "../services/state";
import { useNav } from "../services/routes";
import {
  Button,
  C,
  Choice,
  Round,
  Tap,
  Txt,
  panel,
  row,
} from "../components/UI";
import { Corners, Icon, Mandala } from "../components/Art";
import { clockTime } from "../components/AudioTrack";
import { audioTracks } from "../data/audio";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setReduced);
    const sub = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      setReduced,
    );
    return () => sub.remove();
  }, []);
  return reduced;
}

const malaImage = require("../../assets/rudraksha-mala.png");
const beads = 26;

function Mala({
  count,
  progress,
  size,
}: {
  count: number;
  progress: number;
  size: number;
}) {
  const reduced = useReducedMotion();
  const step = useRef(new Animated.Value(count)).current;
  useEffect(() => {
    if (!count || reduced) {
      step.setValue(count);
      return;
    }
    const turn = Animated.timing(step, {
      toValue: count,
      duration: 190,
      useNativeDriver: Platform.OS !== "web",
    });
    turn.start();
    return () => turn.stop();
  }, [count, reduced, step]);
  const rotate = step.interpolate({
    inputRange: [0, beads],
    outputRange: ["0deg", "360deg"],
    extrapolate: "extend",
  });

  // The photographed loop is centered above the tassel at 40% of its height.
  const radius = 29;
  const circumference = 2 * Math.PI * radius;
  return (
    <View
      pointerEvents="none"
      accessible={false}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: size,
        height: size,
      }}
    >
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Circle
          cx="50"
          cy="40"
          r={radius}
          fill="#491d21"
          stroke="#b7915d"
          strokeWidth="1"
        />
        <Circle
          cx="50"
          cy="40"
          r={radius}
          fill="none"
          stroke="#efc477"
          strokeWidth="1.5"
          strokeDasharray={[circumference, circumference]}
          strokeDashoffset={circumference * (1 - progress)}
          rotation="-90"
          origin="50,40"
        />
      </Svg>
      {/* Rotate just the bead loop about its center. The tassel hangs below it. */}
      <View
        style={{
          position: "absolute",
          bottom: size * 0.04,
          width: size,
          height: size * 0.19,
          overflow: "hidden",
        }}
      >
        <Image
          source={malaImage}
          style={{ position: "absolute", bottom: 0, width: size, height: size }}
        />
      </View>
      <Animated.View
        style={{
          position: "absolute",
          top: -size * 0.01,
          left: 0,
          width: size,
          height: size * 0.82,
          overflow: "hidden",
          transform: [{ rotate }],
        }}
      >
        <Image
          source={malaImage}
          style={{ top: size * 0.01, width: size, height: size }}
        />
      </Animated.View>
    </View>
  );
}
export function CounterScreen({ id }: { id: string }) {
  const { t, lang, update } = useStore(),
    { go } = useNav();
  // A shrine without a catalog mantra uses the deity's name for naam jap.
  const portrait = findPortrait(id) ?? findPortrait("ganesha")!;
  const m = byMantra[id] ?? {
    image: portrait.image,
    category: portrait.name,
    text: portrait.name[lang],
  };
  const { counter: c, full, increment } = useChant(id);
  const [resetTo, setReset] = useState<number | null>(null),
    pulse = useRef(new Animated.Value(1)).current;
  const setCounter = (target: number) => {
    update((s) => ({
      ...s,
      counters: { ...s.counters, [id]: { target, count: 0, paused: false } },
    }));
    setReset(null);
  };
  useEffect(() => {
    if (full) {
      const anim = Animated.sequence([
        Animated.spring(pulse, {
          toValue: 1.05,
          useNativeDriver: Platform.OS !== "web",
        }),
        Animated.spring(pulse, {
          toValue: 1,
          useNativeDriver: Platform.OS !== "web",
        }),
      ]);
      anim.start();
      return () => anim.stop();
    }
  }, [full, pulse]);
  const size = Math.min(336, useWindowDimensions().width - 74);
  return (
    <View
      style={{ maxWidth: 720, width: "100%", alignSelf: "center", gap: 13 }}
    >
      <View style={[row, { gap: 13 }]}>
        <Image
          source={m.image}
          style={{ width: 52, height: 52, borderRadius: 26 }}
        />
        <View style={{ flex: 1 }}>
          <Txt size={13} color={C.orange}>
            {m.category[lang]}
          </Txt>
          <Txt serif size={23}>
            {t("डिजिटल जप माला", "Digital jap mala")}
          </Txt>
        </View>
        <Round
          icon="history"
          label={t("जप इतिहास", "Jap history")}
          onPress={() => go("history")}
        />
      </View>
      <View style={[panel, { alignItems: "center", padding: 17, gap: 12 }]}>
        <Corners ornate />
        <Txt size={24} serif style={{ textAlign: "center" }}>
          {m.text}
        </Txt>
        <Txt color={C.muted} size={13}>
          {t("जप लक्ष्य", "Chanting target")}
        </Txt>
        <View
          style={[row, { gap: 6, justifyContent: "center", flexWrap: "wrap" }]}
        >
          {targets.map((n) => (
            <Choice
              key={n}
              text={String(n)}
              active={c.target === n}
              onPress={() => {
                if (c.target !== n) {
                  if (c.count) setReset(n);
                  else setCounter(n);
                }
              }}
            />
          ))}
        </View>
        <Animated.View
          style={{ transform: [{ scale: pulse }], marginVertical: 5 }}
        >
          <Tap
            onPress={increment}
            label={t("एक जप जोड़ें", "Count one chant")}
            disabled={resetTo !== null}
            style={{
              width: size,
              height: size,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Mala
              key={id}
              count={c.count}
              progress={c.count / c.target}
              size={size}
            />
            <View
              pointerEvents="none"
              style={{
                position: "absolute",
                top: 0,
                width: "100%",
                height: "80%",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon name={full ? "check" : "jap"} color={C.gold} size={26} />
              <Txt serif size={49} color={C.paper}>
                {c.count}
              </Txt>
              <Txt size={15} color="#efd8ac">
                / {c.target}
              </Txt>
            </View>
          </Tap>
        </Animated.View>
        <Txt bold color={C.orange}>
          {full
            ? t("संकल्प पूर्ण हुआ", "Practice complete")
            : c.paused
              ? t("जप विराम पर है", "Practice paused")
              : t("हर जप के साथ माला छुएँ", "Tap the mala after each chant")}
        </Txt>
        {resetTo !== null ? (
          <View style={{ alignItems: "center", gap: 10 }}>
            <Txt>
              {t(
                "नई गिनती शुरू करें? इतिहास सुरक्षित रहेगा।",
                "Start a fresh count? Your chanting history is saved.",
              )}
            </Txt>
            <View style={[row, { gap: 9 }]}>
              <Button
                text={t("हाँ, शुरू करें", "Start fresh")}
                onPress={() => setCounter(resetTo)}
              />
              <Button
                quiet
                text={t("रद्द करें", "Cancel")}
                onPress={() => setReset(null)}
              />
            </View>
          </View>
        ) : (
          <View style={[row, { gap: 10, marginTop: 4 }]}>
            {!full && (
              <Button
                icon={c.paused ? "play" : "pause"}
                text={c.paused ? t("जारी रखें", "Resume") : t("विराम", "Pause")}
                onPress={() =>
                  update((s) => {
                    const v = s.counters[id] ?? blankCounter();
                    return {
                      ...s,
                      counters: {
                        ...s.counters,
                        [id]: { ...v, paused: !v.paused },
                      },
                    };
                  })
                }
              />
            )}
            <Button
              quiet
              icon="reset"
              text={full ? t("नई माला", "New mala") : t("रीसेट", "Reset")}
              onPress={() => setReset(c.target)}
            />
          </View>
        )}
      </View>
    </View>
  );
}
export function Meditation({ id }: { id: string }) {
  const { lang, t, data, update, favorite } = useStore(),
    practice = meditations.find((m) => m.id === id)!;
  const [minutes, setMinutes] = useState(5),
    [left, setLeft] = useState(300),
    [end, setEnd] = useState<number | null>(null),
    [complete, setComplete] = useState(false);
  const [ambient, setAmbient] = useState(true),
    [voice, setVoice] = useState(false),
    [error, setError] = useState("");
  const reduced = useReducedMotion();
  const cycle = useRef(new Animated.Value(0)).current;
  const player = usePlayer(audioTracks.ambient.asset),
    done = useRef(false),
    sessionId = useRef("");
  useEffect(() => {
    if (!end || reduced) {
      cycle.setValue(0);
      return;
    }
    const a = Animated.loop(
      Animated.sequence([
        Animated.timing(cycle, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: Platform.OS !== "web",
        }),
        Animated.timing(cycle, {
          toValue: 0,
          duration: 4000,
          useNativeDriver: Platform.OS !== "web",
        }),
      ]),
    );
    a.start();
    return () => a.stop();
  }, [end, reduced, cycle]);
  useEffect(() => {
    if (!end) return;
    const tick = () => {
      const n = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(n);
      if (n === 0 && !done.current) {
        done.current = true;
        setEnd(null);
        setComplete(true);
        const session = {
          id: sessionId.current,
          practice: id,
          date: dateKey(),
          minutes,
        };
        update((s) => ({ ...s, sessions: [...s.sessions, session] }));
      }
    };
    tick();
    const timer = setInterval(tick, 250);
    return () => clearInterval(timer);
  }, [end, id, minutes, update]);
  useEffect(() => {
    player.loop = true;
    player.volume = 0.32;
    if (end && ambient) {
      Promise.resolve()
        .then(() => player.play())
        .catch(() => setError(t("ध्वनि उपलब्ध नहीं है।", "Audio is unavailable.")));
    } else player.pause();
  }, [end, ambient, player]);
  useEffect(() => {
    if (!end || !voice) return;
    let live = true;
    let timer: ReturnType<typeof setTimeout>;
    const speak = () => {
      if (!live) return;
      Speech.speak(practice.mantra.text, {
        language: "hi-IN",
        rate: 0.73,
        onDone: () => {
          if (live) timer = setTimeout(speak, 4500);
        },
        onError: () => {
          if (live) {
            setVoice(false);
            setError(
              t(
                "हिंदी वाचन के लिए डिवाइस में हिंदी स्वर उपलब्ध होना चाहिए।",
                "Mantra reading requires a Hindi voice on this device.",
              ),
            );
          }
        },
      });
    };
    speak();
    return () => {
      live = false;
      clearTimeout(timer);
      void Speech.stop();
    };
  }, [end, voice, practice]);
  const start = () => {
    if (end) {
      setLeft(Math.max(1, Math.ceil((end - Date.now()) / 1000)));
      setEnd(null);
      return;
    }
    void setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
    setError("");
    if (complete || left === minutes * 60) {
      sessionId.current = id + "-" + Date.now();
      done.current = false;
    }
    const seconds = complete ? minutes * 60 : left;
    setComplete(false);
    setLeft(seconds);
    setEnd(Date.now() + seconds * 1000);
  };
  const active = end !== null || (!complete && left !== minutes * 60);
  return (
    <View
      style={{ gap: 14, width: "100%", maxWidth: 720, alignSelf: "center" }}
    >
      <View style={[row, { gap: 10 }]}>
        <View style={{ flex: 1 }}>
          <Txt serif size={27}>
            {practice.name[lang]}
          </Txt>
          <Txt color={C.muted}>{practice.guide[lang]}</Txt>
        </View>
        <Round
          icon="heart"
          label={t("प्रिय सूची बदलें", "Toggle favorite")}
          active={data.favorites.includes("meditation/" + id)}
          onPress={() => favorite("meditation/" + id)}
        />
      </View>
      <View style={[panel, { alignItems: "center", padding: 16, gap: 13 }]}>
        <Corners ornate />
        <View
          style={{
            height: 215,
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#f6ead4",
            borderRadius: 12,
            overflow: "hidden",
          }}
        >
          <Animated.View
            style={{
              position: "absolute",
              opacity: 0.48,
              transform: [
                {
                  scale: cycle.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.84, 1.15],
                  }),
                },
              ],
            }}
          >
            <Mandala size={203} color="#b07d3e" />
          </Animated.View>
          <View
            style={{
              backgroundColor: "#fff7e6",
              width: 118,
              height: 118,
              borderRadius: 59,
              alignItems: "center",
              justifyContent: "center",
              borderWidth: 1,
              borderColor: C.gold,
            }}
          >
            <Icon
              name={complete ? "check" : "lotus"}
              color={C.orange}
              size={26}
            />
            <Txt serif size={27}>
              {clockTime(left)}
            </Txt>
          </View>
        </View>
        <Txt bold>
          {complete
            ? t("ध्यान पूर्ण हुआ", "Session complete")
            : end
              ? (minutes * 60 - left) % 8 < 4
                ? t("श्वास लें", "Breathe in")
                : t("श्वास छोड़ें", "Breathe out")
              : t("ध्यान अवधि", "Session length")}
        </Txt>
        {!active && (
          <View
            style={[
              row,
              { gap: 7, flexWrap: "wrap", justifyContent: "center" },
            ]}
          >
            {durations.map((n) => (
              <Choice
                key={n}
                active={n === minutes}
                text={n + t(" मिनट", " min")}
                onPress={() => {
                  setMinutes(n);
                  setLeft(n * 60);
                  setComplete(false);
                }}
              />
            ))}
          </View>
        )}
        <View
          style={[row, { gap: 8, justifyContent: "center", flexWrap: "wrap" }]}
        >
          <Choice
            active={ambient}
            text={t("तानपुरा ध्वनि", "Ambient drone")}
            onPress={() => setAmbient(!ambient)}
          />
          <Choice
            active={voice}
            text={t("मंत्र वाचन", "Spoken mantra")}
            onPress={() => setVoice(!voice)}
          />
        </View>
        {error && <Txt size={13}>{error}</Txt>}
        <View style={[row, { gap: 8 }]}>
          <Button
            quiet={!end}
            icon={end ? "pause" : "play"}
            text={
              end
                ? t("विराम", "Pause")
                : active
                  ? t("जारी रखें", "Resume")
                  : t("ध्यान आरंभ करें", "Start meditation")
            }
            onPress={start}
          />
          {active && !end && (
            <Button
              quiet
              text={t("समाप्त करें", "End session")}
              onPress={() => {
                setLeft(minutes * 60);
                setComplete(false);
              }}
            />
          )}
        </View>
        <Txt size={13} color={C.muted}>
          {t("पूर्ण सत्र", "Completed sessions")} ·{" "}
          {data.sessions.filter((s) => s.practice === id).length}
        </Txt>
      </View>
    </View>
  );
}
