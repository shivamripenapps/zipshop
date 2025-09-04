import React from 'react';
import { CommonBox, CommonImage, CommonText } from '@components';
import { responsiveWidth } from '@utils';
import { Pressable } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '@themes';
import { StyleAddressComponent } from './StyleAddress';

type Props = {
  place: string;
  address: string;
};

export const AddressComponent = ({ place, address }: Props) => {
  const { theme } = useTheme();
  const styles = StyleAddressComponent();
  return (
    <CommonBox moreStyles={styles.container}>
      <Pressable
        style={styles.button}
        // onPress={() => setVisible(true)}
      >
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={[theme.colors.logout, theme.colors.logout]}
          style={styles.linear}>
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
          style={styles.linear}>
          <CommonImage
            sourceType="localSvg"
            svgSource="edit_squareRed"
            width={20}
            height={20}
          />
        </LinearGradient>
      </Pressable>
      <CommonText size={16} content={place} />
      <CommonText size={12} content={address} />
    </CommonBox>
  );
};
