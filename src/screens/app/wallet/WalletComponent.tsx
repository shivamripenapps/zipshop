import React from 'react';
import { View } from 'react-native';
import { WalletStyle } from './WalletStyle';
import { IconBackground } from 'src/common/components/icon-background/IconBack';
import { CommonImage, CommonText } from '@components';
import { IconTypes } from '@icons';

type Props = {
  heading?: string;
  price?: Number;
  icon: IconTypes;
  date?: string;
};

export const WalletComponent: React.FC<Props> = ({ heading, price, icon }) => {
  const styles = WalletStyle();

  return (
    <View style={{ flexDirection: 'row' }}>
      <View style={styles.iconbackground}>
        <CommonImage
          sourceType="localSvg"
          svgSource={icon}
          width={24}
          height={24}
        />
      </View>
      <View style={{ flexDirection: 'column' }}>
        <CommonText content={heading} size={12} />
        {/* <CommonText content={}/> */}
      </View>
    </View>
  );
};
