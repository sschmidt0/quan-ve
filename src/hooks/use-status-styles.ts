import { useThemeColor } from "@/src/hooks/use-theme-color";

export const useStatusStyles = (status: string) => {
  const cancelledBg = useThemeColor({}, "cancelledBg");
  const delayedBg = useThemeColor({}, "delayedBg");
  const onTimeBg = useThemeColor({}, "onTimeBg");
  const onTimeText = useThemeColor({}, "onTimeText");
  const delayedText = useThemeColor({}, "delayedText");
  const cancelledText = useThemeColor({}, "cancelledText");

  switch (status) {
    case "cancelled":
      return { backgroundColor: cancelledBg, color: cancelledText };
    case "delayed":
      return { backgroundColor: delayedBg, color: delayedText };
    case "on_time":
      return { backgroundColor: onTimeBg, color: onTimeText };
    default:
      return { backgroundColor: "#E0F2FE", color: "#075985" };
  }
};
