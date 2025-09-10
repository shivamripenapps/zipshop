import React from 'react';
import { View } from 'react-native';
import { CommonImage, CommonText } from '@components';
import { RewardHistoryStyles } from './Style_RewardHistory';
import { responsiveWidth } from '@utils';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '@themes';

type Props = {
  name: string;
  reward: string;
  date: string;
};

export const RewardComponent: React.FC<Props> = ({ name, reward, date }) => {
  const { theme } = useTheme();
  const styles = RewardHistoryStyles();
  return (
    <>
      <View style={styles.container}>
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={[theme.colors.productcard, theme.colors.productcard]}
          style={styles.iconback}>
          <CommonImage
            sourceType="localSvg"
            svgSource="reward"
            width={20}
            height={20}
          />
        </LinearGradient>
        <View style={styles.label}>
          <CommonText content={name} size={17} />
          <CommonText content={date} size={14} color={theme.colors.subtext} />
        </View>
        <View style={[styles.iconback, { marginLeft: responsiveWidth(25) }]}>
          <CommonText content={reward} size={20} color={theme.colors.primary} />
        </View>
      </View>
      <View style={styles.line} />
    </>
  );
};
