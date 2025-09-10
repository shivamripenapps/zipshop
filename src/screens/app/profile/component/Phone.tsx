import React from 'react';
import { Pressable, View, Image } from 'react-native';
import { CommonImage, CommonText } from '@components';
import { useProfileStyles } from './style_profile';
import { responsiveHeight, responsiveWidth } from '@utils';
import { useNavs } from '@hooks';

type Props = {
  item: {
    name: string;
    phone: number;
    url: string;
    icon: React.ComponentType<any>;
  };
};

export const Phone: React.FC<Props> = ({ item }) => {
  const styles = useProfileStyles();

  return (
    <View style={styles.cardContainer}>
      <View style={styles.textContainer}>
        <View style={{ flexDirection: 'row' }}>
          <CommonImage
            sourceType="url"
            source={item.url}
            moreStyles={styles.avatar}
            width={''}
            height={''}
          />
          <View
            style={{
              flexDirection: 'column',
              marginTop: responsiveWidth(1),
            }}>
            <CommonText
              content={item.name}
              size={16}
              moreStyle={{ marginTop: responsiveHeight(0.5) }}
            />
            <CommonText
              content2={item.phone}
              size={14}
              moreStyle={styles.phoneText}
            />
          </View>
        </View>
        {/* <Pressable> */}
        <View
          style={{
            width: responsiveWidth(8.5),
            height: responsiveWidth(8.5),
            borderRadius: responsiveWidth(5),
            backgroundColor: 'red',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Pressable
            onPress={() =>
              useNavs.navigate('MyProfile', {
                url: item.url,
                name: item.name,
                phone: item.phone,
              })
            }>
            <CommonImage
              sourceType="localSvg"
              svgSource="edit_square"
              width={20}
              height={20}
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
};
