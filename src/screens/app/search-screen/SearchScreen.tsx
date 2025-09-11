import { CommonBox, CommonImage, CommonInput } from '@components';
import React from 'react';
import {
  View,
  Text,
  CodegenTypes,
  TouchableOpacity,
  TextInput,
  Pressable,
} from 'react-native';
// import { styles } from './style';
import { useTheme } from '@themes';
import LinearGradient from 'react-native-linear-gradient';
import { responsiveHeight, SCREEN_WIDTH } from '@utils';
import { useNavs } from '@hooks';
import { useSearchStyles } from './Style_search';

export const SearchScreen = () => {
  const { theme } = useTheme();
  const styles = useSearchStyles();

  return (
    <CommonBox>
      <LinearGradient
        colors={[theme.colors.gradient1, theme.colors.gradient2]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient_border}
      />

      <View style={styles.searchContainer}>
        <Pressable onPress={() => useNavs.goback()}>
          <CommonImage
            sourceType="localSvg"
            svgSource="arrow_left"
            width={20}
            height={20}
            moreStyles={styles.arrow_left}
          />
        </Pressable>
        <TextInput
          placeholder="Search for Grocery..."
          // value=""
          placeholderTextColor={theme.colors.subtext}
          style={styles.searchInput}
          value={''}
        />
      </View>
    </CommonBox>
  );
};
