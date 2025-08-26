import React from 'react';
import { View, TouchableOpacity, Pressable } from 'react-native';
import { CommonImage, CommonText } from '@components';
import { useAuthStyles } from '../../Styles';
import { useTheme } from '@themes';
import { responsiveFontSize } from '@utils';


type Props2 = {
  url: string;
  label: string;
  text?: string;
  subtext?: string;
  subtext2?: string;
};

export const BannerCard: React.FC<Props2> = ({
  url = '',
  label = '',
  text = '',
  subtext = '',
  subtext2 = '',
}) => {
  const styles = useAuthStyles();
  const { theme } = useTheme();

  return (
    <View style={styles.box}>
      <View style={styles.bannerImageContainer}>
        <CommonImage
          sourceType="url"
          source={url}
          width={'100%'}
          height={'100%'}
          resizeMode="cover"
          moreStyles={{ opacity: 0.6 }}
        />
      </View>

      <View style={styles.ban_card_box}>
        <CommonText
          content={text}
          color="#000"
          size={responsiveFontSize(2.1)}
          moreStyle={styles.text_ban_card}
        />
        <CommonText content={subtext} moreStyle={styles.subtext_ban_card} />
        <CommonText content={subtext2} moreStyle={styles.subtext2_ban_card} />
        <TouchableOpacity>
          <CommonText
            content={label}
            size={12}
            color={theme.colors.secondary}
            moreStyle={styles.ban_card_discount}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};
