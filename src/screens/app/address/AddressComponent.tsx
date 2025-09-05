import React from 'react';
import { CommonBox, CommonImage, CommonText } from '@components';
import { responsiveWidth } from '@utils';
import { View } from 'react-native';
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
      <View style={styles.iconRow}>
        {/* place name */}
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={[theme.colors.gradient11, theme.colors.gradient22]}
          style={styles.linear_place}>
          <CommonText content={place} />
        </LinearGradient>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {/* right delete button */}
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

          {/* right edit button */}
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
        </View>
      </View>
      <View>
        <CommonText size={12} content={address} />
      </View>
    </CommonBox>
  );
};
