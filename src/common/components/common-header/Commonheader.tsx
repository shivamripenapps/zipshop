import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { View, Pressable } from 'react-native';
import { useTheme } from '@themes';
import { CommonText } from '@components';
import { responsiveHeight, responsiveWidth } from '@utils';
import { ArrowLeft } from '@icons';
import { useNavs } from '@hooks';

type Props = {
  title: string;
  icon1?: React.ComponentType<any>;
  icon2?: React.ComponentType<any>;
  showBackButton?: boolean;
  backTo?: string;
  moreStyle?: {};
};

export const CommonHeader: React.FC<Props> = ({
  title,
  icon1: Icon,
  icon2: Icon2,
  showBackButton = false,
  backTo,
}) => {
  const { theme } = useTheme();
  //   const navigation = useNavs();
  const handleBackPress = () => {
    if (backTo) {
      useNavs.navigate(backTo); // navigate to given page
    } else {
      useNavs.goback(); // default back
    }
  };

  return (
    <LinearGradient
      colors={[theme.colors.gradient1, theme.colors.gradient2]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={{
        height: responsiveHeight(11.6),
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          paddingHorizontal: responsiveWidth(5),
          paddingTop: responsiveHeight(7),
        }}>
        {showBackButton ? (
          <Pressable onPress={handleBackPress}>
            <ArrowLeft width={20} height={20} color={theme.colors.primary} />
          </Pressable>
        ) : (
          <View style={{ width: 20 }} />
        )}

        {/* Title in the center */}
        <CommonText
          content={title}
          size={22}
          color={theme.colors.primary}
          moreStyle
        />

        {/* Right-side optional icon */}
        {Icon ? <Icon /> : <View style={{ width: 20 }} />}
      </View>
    </LinearGradient>
  );
};
