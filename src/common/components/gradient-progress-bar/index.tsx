import { responsiveHeight } from '@utils';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '@themes';

export const GradientProgressBar = ({
  progress = 0.5,
  height = 2,
  //   colors = ['', ''],
  //   trackColors = ['', ''],
}) => {
  const clamped = Math.max(0, Math.min(1, progress));
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.borderLine1, theme.colors.borderLine1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ height }}>
        <View style={{ width: `${clamped * 100}%` }}>
          <LinearGradient
            colors={[theme.colors.gradient1, theme.colors.gradient2]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ height }}
          />
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: responsiveHeight(2),
  },
});
