import React from 'react';
import { Pressable, StyleSheet, ViewStyle, View } from 'react-native';
import { useTheme } from '@themes';
import { responsiveHeight, responsiveWidth } from '@utils';
import LinearGradient from 'react-native-linear-gradient';
import { CommonImage } from '../common-image/CommonImage';
import { CommonText } from '../common-text/CommonText';
import { IconTypes } from '@icons';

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

  return (
    <Pressable onPress={onPress}>
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        colors={[theme.colors.gradient1, theme.colors.gradient2]}
        style={[
          {
            width: responsiveWidth(27),
            height: responsiveHeight(5),
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 25,
            paddingHorizontal: 15,
            marginRight: 10,
          },
        ]}>
        <Pressable
          style={{
            flexDirection: 'row',
            borderWidth: 1,
            borderColor: theme.colors.transparent0,
            borderRadius: 20,
            alignItems: 'center',
            width: 105,
            height: 40,
            justifyContent: 'space-evenly',
            backgroundColor: theme.colors.primary,
          }}>
          <CommonImage
            sourceType="localSvg"
            svgSource={source}
            width={responsiveWidth(5)}
            height={responsiveHeight(2)}
          />
          {/* {Icon ? <Icon /> : <View style={{ width: 20 }} />} */}
          <CommonText content={title} />
          {/* <Svg height={responsiveHeight(2)} width="100%">
            <Defs>
              <SvgLinearGradient id="grad" x1="0" y1="0" x2="100%" y2="0">
                <Stop
                  offset="0"
                  stopColor={theme.colors.gradient1}
                  stopOpacity="1"
                />
                <Stop
                  offset="1"
                  stopColor={theme.colors.gradient2}
                  stopOpacity="1"
                />
              </SvgLinearGradient>
            </Defs>
            <SvgText
              fill="url(#grad)"
              fontSize={15}
              // fontWeight="bold"
              x="50%"
              y="50%"
              textAnchor="middle"
              alignmentBaseline="middle">
              upload
            </SvgText>
          </Svg> */}
        </Pressable>
      </LinearGradient>
    </Pressable>
  );
};
