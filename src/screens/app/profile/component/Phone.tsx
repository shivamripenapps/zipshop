import React from 'react';
import { TouchableOpacity, Pressable, View, Image } from 'react-native';
import { CommonText } from '@components';
import { useProfileStyles } from './style_profile';
import { responsiveHeight, responsiveWidth } from '@utils';
import { Edit_square } from '@icons';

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
          <Image source={{ uri: item.url }} style={styles.avatar} />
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
              // content={item.phone.toString()}
            />
          </View>
        </View>
        <Pressable>
          <View
            style={{
              width: responsiveWidth(8.5),
              height: responsiveWidth(8.5),
              borderRadius: responsiveWidth(5),
              backgroundColor: 'red',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Edit_square color="red" height={17} width={17} />
          </View>
        </Pressable>
      </View>
    </View>
  );
};
