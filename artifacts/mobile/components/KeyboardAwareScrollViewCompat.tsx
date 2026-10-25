import {
  KeyboardAwareScrollView,
  KeyboardAwareScrollViewProps,
} from "react-native-keyboard-controller";
import {
  Platform,
  ScrollView,
  ScrollViewProps,
  KeyboardAvoidingView,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import type React from "react";

type Props = KeyboardAwareScrollViewProps & ScrollViewProps & {
  enableAvoidingView?: boolean;
};

export function KeyboardAwareScrollViewCompat({
  children,
  keyboardShouldPersistTaps = "handled",
  enableAvoidingView = true,
  ...props
}: Props) {
  if (Platform.OS === "web") {
    return (
      <ScrollView keyboardShouldPersistTaps={keyboardShouldPersistTaps} {...props}>
        {children}
      </ScrollView>
    );
  }
  return (
    <KeyboardAwareScrollView
      keyboardShouldPersistTaps={keyboardShouldPersistTaps}
      enabled={enableAvoidingView}
      {...props}
    >
      {children}
    </KeyboardAwareScrollView>
  );
}

/** Bottom-sheet / modal wrapper that lifts content above the keyboard. */
export function KeyboardAvoidingSheet({
  children,
  style,
  contentPosition = "end",
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  contentPosition?: "end" | "center";
}) {
  return (
    <KeyboardAvoidingView
      behavior="padding"
      style={[
        {
          flex: 1,
          justifyContent: contentPosition === "center" ? "center" : "flex-end",
        },
        style,
      ]}
    >
      {children}
    </KeyboardAvoidingView>
  );
}

export default KeyboardAwareScrollViewCompat;
