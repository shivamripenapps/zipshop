import * as React from 'react';
import {
  Pressable,
  StyleProp,
  ViewStyle,
  ActivityIndicator,
} from 'react-native';
import { CommonText, CommonImage } from '@components';
import { getThemedDefaultStyles, AppTheme } from '@themes';
import type { IconTypes } from '@icons';
import type { FontTypes } from '@fonts';
import { responsiveHeight } from '@utils';
import { useTheme } from '@themes';
import LinearGradient from 'react-native-linear-gradient';

type ButtonStyles = {
  container: (
    width: any,
    height: any,
    theme?: AppTheme,
    disabled?: boolean,
  ) => StyleProp<ViewStyle>;
};

// Create a function to generate the styles
const createButtonStyles = (
  width: any,
  height: any,
  theme?: AppTheme,
  disabled?: boolean,
): StyleProp<ViewStyle> => ({
  width,
  height,
  borderRadius: 12,
  backgroundColor: theme
    ? disabled
      ? theme.colors.transparent0
      : theme.colors.transparent0
    : undefined,
});

const styles: ButtonStyles = {
  container: (
    width: any,
    height: any,
    theme?: AppTheme,
    disabled: boolean = false,
  ) => createButtonStyles(width, height, theme, disabled),
};

type Props = {
  width?: any;
  height?: any;
  moreButtonStyle?: {};
  contentType?: 'url' | 'localNonSvg' | 'localSvg';
  textColor?: string;
  textSize?: number;
  lineHeight?: number;
  fontType?: FontTypes | keyof FontTypes;
  label?: string;
  moreTextStyle?: {};
  imgWidth?: string | number;
  imgHeight?: string | number;
  imgSource?: string;
  svgType?: IconTypes;
  svgColor?: string;
  disabled?: boolean;
  onPress?: () => void;
  onLongPress?: () => void;
  loader?: boolean;
};

export const CommonButton: React.FC<Props> = ({
  width = '100%',
  height = responsiveHeight(6),
  moreButtonStyle,
  contentType = 'text',
  label,
  textColor,
  textSize = 2.2,
  lineHeight = (textSize ?? 2.2) + 5,
  moreTextStyle,
  svgType,
  svgColor,
  imgWidth,
  imgHeight,
  imgSource,
  disabled = false,
  onPress,
  onLongPress,
  loader,
  fontType = 'InterBold',
}): React.JSX.Element => {
  const { theme } = useTheme();
  const Colors = theme.colors;
  const themedStyles = getThemedDefaultStyles(theme);

  return (
    <LinearGradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      colors={[Colors.gradient1, Colors.gradient2]}
      style={[
        styles.container(width, height, theme, disabled),
        themedStyles.centerContent,
        { opacity: disabled ? 0.5 : 1 },
        moreButtonStyle,
      ]}>
      <Pressable
        style={[
          styles.container(width, height, theme, disabled),
          themedStyles.centerContent,
        ]}
        onPress={onPress}
        disabled={disabled}
        onLongPress={onLongPress}>
        {!loader && contentType === 'text' ? (
          <CommonText
            content={label || ''}
            color={textColor}
            size={textSize}
            fontType={fontType as FontTypes}
            lineHeight={lineHeight}
            moreStyle={moreTextStyle}
          />
        ) : !loader && contentType === 'localNonSvg' ? (
          <CommonImage
            source={imgSource}
            sourceType={contentType}
            width={imgWidth || '100%'}
            height={imgHeight || '100%'}
            resizeMode={'contain'}
          />
        ) : (
          !loader &&
          contentType === 'localSvg' && (
            <CommonImage
              svgSource={svgType}
              sourceType={contentType}
              width={imgWidth || '100%'}
              height={imgHeight || '100%'}
              color={svgColor}
              resizeMode={'contain'}
            />
          )
        )}
        {loader && <ActivityIndicator size={'small'} color={Colors.primary} />}
      </Pressable>
    </LinearGradient>
  );
};
