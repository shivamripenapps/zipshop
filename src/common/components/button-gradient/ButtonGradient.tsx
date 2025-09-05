import React from 'react';
import { Pressable, StyleSheet, ViewStyle, View } from 'react-native';
import { useTheme } from '@themes';
import { responsiveHeight, responsiveWidth } from '@utils';
import LinearGradient from 'react-native-linear-gradient';
import { CommonImage, CommonText } from '@components';
import { IconTypes } from '@icons';
import { StyleButtonGradient } from './StyleButtonGradient';

type Props = {
  title: string;
  onPress?: () => void;
  source?: IconTypes;
  style?: ViewStyle;
};

export const ButtonGradient: React.FC<Props> = ({
  title,
  onPress,
  style,
  source,
}) => {
  const { theme } = useTheme();
  const styles = StyleButtonGradient();

  return (
    <Pressable>
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        colors={[theme.colors.gradient1, theme.colors.gradient2]}
        style={styles.container}>
        <Pressable onPress={onPress} style={styles.styleButton}>
          <CommonImage
            sourceType="localSvg"
            svgSource={source}
            width={responsiveWidth(5)}
            height={responsiveHeight(2)}
          />

          <CommonText content={title} color={theme.colors.gradient1} />
        </Pressable>
      </LinearGradient>
    </Pressable>
  );
};
