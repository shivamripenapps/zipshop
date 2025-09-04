import React from 'react';
import { CommonBox, CommonImage, CommonText } from '@components';
import { responsiveWidth, SCREEN_WIDTH } from '@utils';
import { IconBackground } from 'src/common/components/icon-background/IconBack';
import { Pressable } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '@themes';

type Props = {
  place: string;
  address: string;
};

export const AddressComponent = ({ place, address }: Props) => {
  const { theme } = useTheme();
  return (
    <CommonBox
      moreStyles={{
        borderColor: '#EFEFEF',
        borderWidth: 1,
        borderRadius: 10,
        width: SCREEN_WIDTH / 1.12,
        marginVertical: responsiveWidth(5),
        // marginHorizontal: responsiveWidth(800),
      }}>
      <Pressable
        style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}
        // onPress={() => setVisible(true)}
      >
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={[theme.colors.logout, theme.colors.logout]}
          style={{
            width: responsiveWidth(10),
            height: responsiveWidth(10),
            borderRadius: responsiveWidth(5),
            backgroundColor: theme.colors.transparent0,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <CommonImage
            sourceType="localSvg"
            svgSource="delete"
            width={20}
            height={20}
          />
        </LinearGradient>
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={[theme.colors.logout, theme.colors.logout]}
          style={{
            width: responsiveWidth(10),
            height: responsiveWidth(10),
            borderRadius: responsiveWidth(5),
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <CommonImage
            sourceType="localSvg"
            svgSource="edit_squareRed"
            width={20}
            height={20}
            // color={theme.colors.error}
          />
        </LinearGradient>
      </Pressable>
      <CommonText size={16} content={place} />
      <CommonText size={12} content={address} />
    </CommonBox>
  );
};
