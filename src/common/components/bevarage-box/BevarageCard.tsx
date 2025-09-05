import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { CommonImage, CommonText } from '@components';
import { useTheme } from '@themes';
import { useBevStyles } from './bevarage';
import LinearGradient from 'react-native-linear-gradient';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from '@utils';

type Props2 = {
  url: string;
  name: string;
  onPress?: () => void;
};

export const BevarageCard: React.FC<Props2> = ({
  url = '',
  name = '',
  onPress,
}) => {
  const styles = useBevStyles();
  const { theme } = useTheme();
  // const navigation = useNavs();
  const formatLabel = (text: string) => {
    const words = text.split(' ');
    if (words.length <= 1) return text;
    return words[0] + ' ' + words[1] + '\n' + words.slice(2).join(' ');
  };

  return (
    <TouchableOpacity onPress={onPress} style={styles.beverageCardContainer}>
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        colors={[theme.colors.gradient11, theme.colors.gradient22]}
        style={{
          width: responsiveWidth(20),
          height: responsiveHeight(9),
          borderRadius: 10,
        }}>
        <CommonImage
          sourceType="url"
          source={url}
          width={'100%'}
          height={'100%'}
          moreStyles={{
            backgroundColor: theme.colors.transparent0,
            paddingVertical: responsiveHeight(1),
            paddingHorizontal: responsiveWidth(1),
            marginTop: responsiveHeight(1),
          }}
        />
      </LinearGradient>
      <CommonText
        content={formatLabel(name)}
        size={10}
        color={theme.colors.secondary}
        moreStyle={styles.beverageNameText}
      />
    </TouchableOpacity>
  );
};
