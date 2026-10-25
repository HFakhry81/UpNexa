import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import VectorIcon from "@/components/VectorIcon";
import { useColors } from "@/hooks/useColors";
import { useApp } from "@/context/AppContext";

const ALEX_COORDS = { latitude: 31.2001, longitude: 29.9187 };

export interface PickedLocation {
  latitude: number;
  longitude: number;
  displayNameAr?: string;
  displayNameEn?: string;
  suburbAr?: string;
  suburbEn?: string;
  cityAr?: string;
  cityEn?: string;
  stateAr?: string;
  stateEn?: string;
  street?: string;
}

interface MapPickerModalProps {
  visible: boolean;
  initialCoords?: { latitude: number; longitude: number } | null;
  onConfirm: (loc: PickedLocation) => void;
  onClose: () => void;
}

function getApiBase(): string {
  if (process.env.EXPO_PUBLIC_DOMAIN) {
    return `https://${process.env.EXPO_PUBLIC_DOMAIN}`;
  }
  return "";
}

export default function MapPickerModal({
  visible,
  initialCoords,
  onConfirm,
  onClose,
}: MapPickerModalProps) {
  const colors = useColors();
  const { isRTL } = useApp();
  const [coords, setCoords] = useState(initialCoords ?? ALEX_COORDS);
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setCoords(initialCoords ?? ALEX_COORDS);
    setAddress("");
  }, [visible, initialCoords]);

  const confirmLocation = async () => {
    setLoading(true);
    try {
      let displayNameAr = address;
      let displayNameEn = address;
      const base = getApiBase();
      if (base) {
        const response = await fetch(
          `${base}/api/geo/reverse?lat=${coords.latitude}&lon=${coords.longitude}`,
        );
        if (response.ok) {
          const result = await response.json();
          displayNameAr = result.resultAr?.display_name ?? address;
          displayNameEn = result.resultEn?.display_name ?? address;
        }
      }
      onConfirm({ ...coords, displayNameAr, displayNameEn, street: address });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View
          style={[
            styles.header,
            { backgroundColor: colors.card, borderBottomColor: colors.border },
          ]}
        >
          <TouchableOpacity onPress={onClose} style={styles.headerButton}>
            <VectorIcon name="x" size={22} color={colors.mutedForeground} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: colors.foreground }]}>
            {isRTL ? "طھط­ط¯ظٹط¯ ط§ظ„ظ…ظˆظ‚ط¹" : "Pin Location"}
          </Text>
          <TouchableOpacity
            onPress={confirmLocation}
            style={[styles.headerButton, { backgroundColor: colors.primary }]}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <VectorIcon name="check" size={20} color="#fff" />
            )}
          </TouchableOpacity>
        </View>

        <View style={[styles.content, { backgroundColor: colors.muted }]}>
          <VectorIcon name="map" size={52} color={colors.mutedForeground} />
          <Text style={[styles.message, { color: colors.foreground }]}>
            {isRTL
              ? "ط­ط¯ط¯ ط¹ظ†ظˆط§ظ†ظƒ ظ„ط¥ظƒظ…ط§ظ„ ط§ظ„ط·ظ„ط¨"
              : "Enter your address to continue"}
          </Text>
          <Text style={[styles.coordinates, { color: colors.mutedForeground }]}>
            {coords.latitude.toFixed(5)}, {coords.longitude.toFixed(5)}
          </Text>
          <TextInput
            value={address}
            onChangeText={setAddress}
            placeholder={isRTL ? "ط§ظ„ط¹ظ†ظˆط§ظ† ط£ظˆ ط§ط³ظ… ط§ظ„ط´ط§ط±ط¹" : "Address or street"}
            placeholderTextColor={colors.mutedForeground}
            style={[
              styles.input,
              {
                color: colors.foreground,
                backgroundColor: colors.card,
                borderColor: colors.border,
                textAlign: isRTL ? "right" : "left",
              },
            ]}
          />
          <TouchableOpacity
            onPress={confirmLocation}
            style={[styles.confirmButton, { backgroundColor: colors.primary }]}
            disabled={loading}
          >
            <Text style={styles.confirmText}>
              {isRTL ? "طھط£ظƒظٹط¯ ط§ظ„ظ…ظˆظ‚ط¹" : "Confirm location"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    alignItems: "center",
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  headerButton: {
    alignItems: "center",
    borderRadius: 10,
    height: 40,
    justifyContent: "center",
    width: 40,
  },
  title: { fontSize: 18, fontWeight: "700" },
  content: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  message: { fontSize: 18, fontWeight: "600", marginTop: 16, textAlign: "center" },
  coordinates: { fontSize: 13, marginTop: 8 },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 24,
    maxWidth: 520,
    paddingHorizontal: 14,
    paddingVertical: 12,
    width: "100%",
  },
  confirmButton: { borderRadius: 10, marginTop: 14, paddingHorizontal: 24, paddingVertical: 13 },
  confirmText: { color: "#fff", fontSize: 15, fontWeight: "700" },
});
