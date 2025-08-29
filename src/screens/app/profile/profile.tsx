import React from 'react';
import { View } from 'react-native';
import { CommonBox, CommonText } from '@components';
import { useProfileStyles } from '../profile/component/style_profile';
import { useTheme } from '@themes';
import { AccInformation } from '../profile/component/acc_information';
import { Phone } from './component/Phone';
import {
  Address,
  Contact,
  Privacy_gradient,
  Terms_condn,
  Edit_square,
  Mylist,
  Myorder,
  Privacy_red,
} from '@icons';
import { LinearGradient } from 'react-native-linear-gradient';
import { responsiveHeight, responsiveWidth } from '@utils';
import { IconBackground } from 'src/common/components/icon-background/IconBack';

export const Profile = () => {
  const styles_profile = useProfileStyles();
  const { theme } = useTheme();

  const menuItems = [
    { label: 'My Address', icon: Address },
    { label: 'Contact Us', icon: Contact },
    { label: 'Terms & Condition', icon: Terms_condn },
    { label: 'Privacy Policy', icon: Privacy_gradient },
  ];

  const Profile_item = {
    name: 'abc',
    phone: 9898989898,
    url: 'https://randomuser.me/api/portraits/men/75.jpg',
    icon: Edit_square,
  };

  return (
    <CommonBox>
      <LinearGradient
        colors={[theme.colors.gradient1, theme.colors.gradient2]} // change as per theme
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles_profile.header}>
        <CommonText
          content="My Profile"
          size={22}
          color={theme.colors.primary}
          moreStyle={styles_profile.myProfile}
        />
      </LinearGradient>

      <View style={styles_profile.profile_container}>
        <Phone item={Profile_item} />

        <View style={styles_profile.order_list}>
          <View style={styles_profile.list_style}>
            <IconBackground source={Mylist} />
            <CommonText
              content="My Order List"
              size={16}
              moreStyle={{ marginTop: 10 }}
            />
          </View>
          <View style={styles_profile.list_style}>
            <IconBackground source={Myorder} />
            <CommonText
              content="My Order"
              size={16}
              moreStyle={{ marginTop: 10 }}
            />
          </View>
        </View>

        {menuItems.map(item => (
          <AccInformation key={item.label} item={item} />
        ))}

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            marginVertical: responsiveHeight(1),
          }}>
          <LinearGradient
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            colors={[theme.colors.logout, theme.colors.logout]}
            style={{
              width: responsiveWidth(10),
              height: responsiveWidth(10),
              borderRadius: responsiveWidth(5),
              backgroundColor: theme.colors.transparent0,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Privacy_red width={20} height={20} />
          </LinearGradient>
          <CommonText
            content="Logout"
            size={16}
            color={theme.colors.discountedPrice}
          />
        </View>
      </View>
    </CommonBox>
  );
};
