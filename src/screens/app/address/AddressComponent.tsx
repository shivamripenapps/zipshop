import React from 'react';
import { CommonBox, CommonImage, CommonText } from '@components';
import { Pressable, View } from 'react-native';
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

  // split into two parts at first comma
  const [line1, line2] = address.split(/,(.*)/).map(s => s.trim());

  return (
    <CommonBox moreStyles={styles.container}>
      <View style={styles.iconRow}>
        {/* place name */}
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={[theme.colors.gradient11, theme.colors.gradient22]}
          style={styles.linear_place}>
          <CommonText content={place} color={theme.colors.upload_button} />
        </LinearGradient>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          {/* right delete button */}
          <Pressable>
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
          </Pressable>

          <Pressable>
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
          </Pressable>
        </View>
      </View>

      {/* ✅ Address in 2 lines */}
      <View style={styles.address}>
        <CommonText size={14} content={line1} />
        {line2 && <CommonText size={14} content={line2} />}
      </View>
    </CommonBox>
  );
};
