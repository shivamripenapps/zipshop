import React from 'react';
import { TouchableOpacity, Pressable, View, Image } from 'react-native';
import { CommonText } from '@components';
import { useProfileStyles } from './style_profile';
import { ArrowRight } from '@icons';

type Props = {
  name: string;
  email: string;
  url: string;
};

export const Email: React.FC<Props> = ({ name, email, url }) => {
  const styles = useProfileStyles();

  return (
    <Pressable
      onPress={() => console.log('Pressed')}
      style={styles.cardContainer}>
      <View style={styles.email_profile}>
        {/* Avatar */}
        <Image source={{ uri: url }} style={styles.avatar} />

        {/* Name & Email */}
        <View style={styles.textContainer}>
          <View style={{ flexDirection: 'row' }}>
            <CommonText content={name} size={16} numberOfLines={1} />
            <ArrowRight width={20} height={20} />
          </View>
          <CommonText content={email} size={14} moreStyle={styles.emailText} />
        </View>

        {/* Arrow Icon */}
      </View>
    </Pressable>
  );
};
