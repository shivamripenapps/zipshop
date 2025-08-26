import React from 'react';
import {
  View,
  StatusBar,
  Platform,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { CommonBox, CommonText } from '@components';
import { useprofileStyles } from '../profile/component/style_profile';
import { useAuthStyles } from '../Styles';
import { Delete } from '@icons';
import { useTheme } from '@themes';
import { AccInformation } from '../profile/component/acc_information';
import { Email } from '../profile/component/Email';
import { Booking, Location, Help, Lock, Privacy, Terms, Heart } from '@icons';
import { responsiveFontSize } from '@utils';

export const Profile = () => {
  const styles_profile = useprofileStyles();
  const styles = useAuthStyles();
  const { theme } = useTheme();

  const menuItems = [
    { label: 'My Bookings', Icon: Booking },
    { label: 'My Favourites', Icon: Heart },
    { label: 'My Address', Icon: Location },
    { label: 'Change Password', Icon: Lock },
    { label: 'Help & Support', Icon: Help },
    { label: 'Terms & Conditions', Icon: Terms },
    { label: 'Privacy Policy', Icon: Privacy },
  ];

  const email_item = {
    name: 'abc',
    email: 'abc@gmail.com',
    url: 'https://randomuser.me/api/portraits/men/75.jpg',
  };

  return (
    <CommonBox moreStyles={styles_profile.profile_container}>
      <View
        style={{
          marginTop:
            Platform.OS === 'android'
              ? Number(StatusBar.currentHeight) + 5
              : 60,
          // marginHorizontal: 25,
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <CommonText
            content="My Profile"
            size={24}
            moreStyle={styles.zip_heading}
          />
        </View>
        {/* Email  */}
        {/* {email_item.map(({ name, email, url }, index) => {
          return (
            <Email
              key={index?.toString()}
              name={name}
              email={email}
              url={url}
            />
          );
        })} */}
        return (
        <Email
          name={email_item.name}
          email={email_item.email}
          url={email_item.url}
        />
        )
      </View>

      <CommonText
        content="Account Information"
        size={18}
        moreStyle={styles_profile.container}
      />

      {menuItems.map((item, index) => {
        return <AccInformation key={index?.toString()} item={item} />;
      })}
      <TouchableOpacity>
        <View style={styles.delete_box}>
          <Delete />
          <CommonText
            content="Delete your Account"
            size={responsiveFontSize(1.5)}
            color={theme.colors.delete_acc}
          />
        </View>
      </TouchableOpacity>
    </CommonBox>
  );
};
