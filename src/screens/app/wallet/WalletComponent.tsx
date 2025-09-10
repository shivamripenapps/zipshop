import React from 'react';
import { View } from 'react-native';
import { CommonImage, CommonText } from '@components';
import { WalletStyle } from './WalletStyle';
import { IconTypes } from '@icons';

type Props = {
  type: string; // "Reward" or "Order"
  amount: number;
  icon: IconTypes;
  date: string;
};

export const TransactionItem = ({ type, amount, icon, date }: Props) => {
  const styles = WalletStyle();
  const textColor = type === 'Reward' ? 'green' : 'red';

  // Parse date
  const parsedDate = new Date(date);
  const day = parsedDate.getDate();
  const month = parsedDate.toLocaleString('default', { month: 'short' }); // e.g. "Feb"
  const year = parsedDate.getFullYear();
  const time = parsedDate.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <>
      <View style={styles.reward}>
        <View style={styles.icon_label}>
          <View style={styles.iconbackground}>
            <CommonImage
              sourceType="localSvg"
              svgSource={icon}
              width={18}
              height={18}
            />
          </View>
          <View>
            <CommonText content={type} size={16} />
            <CommonText
              content={`${day} ${month} ${year}, ${time}`}
              size={12}
            />
          </View>
        </View>

        {/* Right side: Amount */}
        <CommonText
          content={`₹${amount}`}
          size={16}
          moreStyle={[styles.money, { color: textColor }]}
        />
      </View>
      {/* <View style={styles.line} /> */}
    </>
  );
};
