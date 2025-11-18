import React, { useEffect, useRef } from "react";
import { Animated, ViewStyle } from "react-native";

type LoadingSkeletonProps = {
  width?: number | string;
  height?: number;
  radius?: number;
  className?: string;
  style?: ViewStyle;
};

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  width = "100%",
  height = 16,
  radius = 12,
  className = "",
  style,
}) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.8,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 700,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => {
      animation.stop();
    };
  }, [opacity]);

  return (
    <Animated.View
      className={`bg-gray-200 ${className}`}
      style={[{ width, height, borderRadius: radius, opacity }, style]}
    />
  );
};
