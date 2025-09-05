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
        style={{
          height: responsiveHeight(10),
          justifyContent: 'center',
          width: SCREEN_WIDTH,
        }}
      />

      {/* <CommonInput
        keyboardType="default"
        leftIcon="arrow_left"
        placeholder="Search for Grocery..."
        onPressLeftIcon={() => {
          useNavs.goback();
        }}
        // value=""
        placeholderTextColor={theme.colors.subtext}
        moreContainerStyle={{
          alignSelf: 'center',
          flexDirection: 'row',
          // height: responsiveHeight(5),
          width: SCREEN_WIDTH / 1.12,
          borderRadius: 10,
          shadowColor: theme.colors.black,
          shadowOpacity: 0.1,
          shadowOffset: { width: 0, height: 2 },
          shadowRadius: 4,
          elevation: 5,
          marginBottom: responsiveHeight(5),
          marginTop: responsiveHeight(-2),
          // backgroundColor :'red'
        }}
        value={''}
      /> */}

      <View
        style={styles.searchContainer}
        // onPress={() => useNavs.navigate('SearchScreen')}
      >
        <Pressable onPress={() => useNavs.goback()}>
          <CommonImage
            sourceType="localSvg"
            svgSource="arrow_left"
            width={20}
            height={20}
            moreStyles={{
              marginLeft: 10,
            }}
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
