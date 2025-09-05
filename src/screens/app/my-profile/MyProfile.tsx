import React from 'react';
import {
  CommonBox,
  ButtonBottom,
  CommonHeader,
  CommonText,
  CommonImage,
} from '@components';
import { View, Image, Pressable, Text } from 'react-native';
import { useMyProfileStyles } from './Myprofile_styles';
import { useTheme } from '@themes';
import { Delete_white, Edit_square } from '@icons';
import { useRoute } from '@react-navigation/native';

// export const MyProfile: React.FC<Prop> = ({ url }) => {
export const MyProfile = () => {
  const mystyles_profile = useMyProfileStyles();
  const theme = useTheme();
  const route = useRoute();
  const { url } = (route.params ?? {}) as { url?: string };
  const { name } = (route.params ?? {}) as { name?: string };
  const { phone } = (route.params ?? {}) as { phone?: string };
  const { email } = (route.params ?? {}) as { email?: string };

  return (
    <>
      <CommonBox>
        <CommonHeader
          title="My Profile"
          icon1={Delete_white}
          showBackButton={true}
        />
        <View style={mystyles_profile.profile_view}>
          <CommonImage
            sourceType="url"
            source={url}
            moreStyles={mystyles_profile.myprofile_avatar}
            width={''}
            height={''}
          />
          <Pressable>
            <View style={mystyles_profile.Edit_square}>
              <Pressable>
                <Edit_square color="red" height={17} width={17} />
              </Pressable>
            </View>
          </Pressable>
        </View>

        <View style={mystyles_profile.profile_container}>
          <CommonText content="Customer ID" />
          <CommonText
            content={phone}
            moreStyle={mystyles_profile.input_container}
          />
          <CommonText content="Full Name" />
          <CommonText
            content={name}
            moreStyle={mystyles_profile.input_container}
          />
          <CommonText content="Email Address" />

          <CommonText
            content={email}
            moreStyle={mystyles_profile.input_container}
          />
        </View>
      </CommonBox>

      {/* bottom button */}
      <ButtonBottom
        title="Save & Update"
        onPress={() => console.log('Submit pressed ✅')}
      />
    </>
  );
};
