import { useAuth } from "@/lib/hooks/useAuth";
import { Feather } from "@expo/vector-icons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Page() {
  const { loading, token } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && token) {
      router.replace("/(tabs)/Home");
    }
  }, [token, loading]);

  return (
    <View style={styles.container}>
      <View style={styles.circleTopRight} />
      <View style={styles.circleBottomLeft} />

      <View style={styles.main}>
        <View style={styles.logoWrap}>
          <View style={styles.logoIcon}>
            <MaterialIcons name="spa" size={36} color="#fff" />
          </View>
        </View>

        <View style={styles.textBlock}>
          <Text style={styles.eyebrow}>Welcome to</Text>
          <Text style={styles.title}>Asian{"\n"}Massage</Text>
          <Text style={styles.subtitle}>
            Relax, unwind, and rejuvenate with professional massage services booked anytime.
          </Text>
        </View>

        <View style={styles.pills}>
          {["Licensed therapists", "Easy booking", "Flexible schedule"].map((label) => (
            <View key={label} style={styles.pill}>
              <Feather name="check-circle" size={13} color="#6366f1" />
              <Text style={styles.pillText}>{label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.ctaBlock}>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => router.push("/(auth)/login")}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryBtnText}>Get Started</Text>
            <Feather name="arrow-right" size={18} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => router.push("/(auth)/login")}
            activeOpacity={0.7}
          >
            <Text style={styles.secondaryBtnText}>I already have an account</Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    overflow: "hidden",
  },

  circleTopRight: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: "#eef2ff",
    top: -100,
    right: -100,
  },
  circleBottomLeft: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "#f0fdf4",
    bottom: -60,
    left: -80,
  },

  main: {
    flex: 1,
    paddingHorizontal: 28,
    paddingVertical: 60,
    justifyContent: "center",
    gap: 32,
  },

  logoWrap: {
    alignItems: "flex-start",
  },
  logoIcon: {
    width: 68,
    height: 68,
    borderRadius: 20,
    backgroundColor: "#6366f1",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#6366f1",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 10,
  },

  textBlock: {
    gap: 12,
  },
  eyebrow: {
    fontSize: 15,
    color: "#9ca3af",
    fontWeight: "500",
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 52,
    fontWeight: "800",
    color: "#111827",
    lineHeight: 56,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    lineHeight: 24,
    maxWidth: 320,
  },

  pills: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#eef2ff",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  pillText: {
    fontSize: 13,
    color: "#4338ca",
    fontWeight: "600",
  },

  ctaBlock: {
    gap: 14,
  },
  primaryBtn: {
    backgroundColor: "#6366f1",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 17,
    borderRadius: 16,
    shadowColor: "#6366f1",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  primaryBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  secondaryBtn: {
    alignItems: "center",
    paddingVertical: 12,
  },
  secondaryBtnText: {
    color: "#9ca3af",
    fontSize: 14,
    fontWeight: "500",
  },
});