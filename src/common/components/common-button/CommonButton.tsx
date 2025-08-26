import * as React from 'react';
import {
  Pressable,
  StyleProp,
  ViewStyle,
  ActivityIndicator,
} from 'react-native';
import { CommonText, CommonImage } from '@components';
import { getThemedDefaultStyles, AppTheme } from '@themes';
import type { fontFamily } from '../common-text/types/fontfamily';
import type { IconTypes } from '../../../assets/icons/icons';
import { responsiveHeight } from '@utils';
import { useTheme } from '@themes';

type ButtonStyles = {
  container: (
    width: 32,
    height: 275,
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
      ? theme.colors.grey
      : theme.colors.secondary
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
  contentType?: 'uri' | 'text' | 'img' | 'svg';
  textColor?: string;
  textSize?: number;
  lineHeight?: number;
  fontType?: fontFamily | keyof fontFamily;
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
  fontWeight?: string;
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
  fontWeight,
  fontType = 'Clash_MEDIUM',
}): React.JSX.Element => {
  const { theme } = useTheme();
  const Colors = theme.colors;
  const themedStyles = getThemedDefaultStyles(theme);

  return (
    <Pressable
      style={[
        styles.container(width, height, theme, disabled),
        themedStyles.centerContent,
        moreButtonStyle,
        disabled && { opacity: 0.5 },
      ]}
      onPress={onPress}
      disabled={disabled}
      onLongPress={onLongPress}>
      {!loader && contentType === 'text' ? (
        <CommonText
          content={label || ''}
          color={textColor}
          size={textSize}
          fontType={fontType as fontFamily | keyof fontFamily | undefined}
          lineHeight={lineHeight}
          moreStyle={moreTextStyle}
        />
      ) : !loader && contentType === 'img' ? (
        <CommonImage
          source={imgSource}
          sourceType={contentType}
          width={imgWidth || '100%'}
          height={imgHeight || '100%'}
          resizeMode={'contain'}
        />
      ) : (
        !loader &&
        contentType === 'svg' && (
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
  );
};
