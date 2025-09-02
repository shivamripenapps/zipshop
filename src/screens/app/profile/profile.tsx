import React from 'react';
import { Pressable, TouchableOpacity, View } from 'react-native';
import { CommonBox, CommonText, CommonImage } from '@components';
import { useProfileStyles } from '../profile/component/style_profile';
import { useTheme } from '@themes';
import { AccInformation } from './component/Acc_information';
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
import { CommonHeader } from 'src/common/components/common-header/Commonheader';
import { LinearGradient } from 'react-native-linear-gradient';
import { responsiveHeight, responsiveWidth } from '@utils';
import { IconBackground } from 'src/common/components/icon-background/IconBack';
import { DialogBox } from './component/dialog-box/DialogBox';
import { useState } from 'react';

export const Profile = () => {
  const styles_profile = useProfileStyles();
  const { theme } = useTheme();
  const [visible, setVisible] = useState(false);
  const menuItems = [
    { label: 'My Address', icon: 'address' },
    { label: 'Contact Us', icon: 'contact' },
    { label: 'Terms & Condition', icon: 'terms_condn' },
    { label: 'Privacy Policy', icon: 'privacy_gradient' },
  ];

  const Profile_item = {
    name: 'abc',
    phone: 9898989898,
    url: 'https://randomuser.me/api/portraits/men/75.jpg',
    icon: Edit_square,
  };

  return (
    <CommonBox>
      <CommonHeader title="My Profile" />

      <View style={styles_profile.profile_container}>
        <Phone item={Profile_item} />

        <View style={styles_profile.order_list}>
          <TouchableOpacity style={styles_profile.list_style}>
            <IconBackground source={'mylist'} />
            <CommonText
              content="My Order List"
              size={16}
              moreStyle={{ marginTop: 10 }}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles_profile.list_style}>
            <IconBackground source={'myorder'} />
            <CommonText
              content="My Order"
              size={16}
              moreStyle={{ marginTop: 10 }}
            />
          </TouchableOpacity>
        </View>

        {menuItems.map(item => (
          <AccInformation key={item.label} item={item} />
        ))}

        <Pressable
          style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}
          onPress={() => setVisible(true)}>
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
            {/* <Privacy_red width={20} height={20} /> */}
            <CommonImage
              sourceType="localSvg"
              svgSource="privacy_red"
              width={20}
              height={20}
            />
          </LinearGradient>
          <CommonText
            content="Logout"
            size={16}
            color={theme.colors.discountedPrice}
          />
        </Pressable>
        <DialogBox
          visible={visible}
          setVisible={setVisible}
          onConfirm={() => {
            setVisible(false);
            console.log('User logged out ✅');
          }}
        />
      </View>
    </CommonBox>
  );
};
