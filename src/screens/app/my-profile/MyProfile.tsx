import React from 'react';
import {
  CommonBox,
  ButtonBottom,
  CommonHeader,
  CommonText,
  CommonImage,
} from '@components';
import { View, Pressable, Text } from 'react-native';
import { useMyProfileStyles } from './Myprofile_styles';
import { useTheme } from '@themes';
import { Delete_white, Edit_square } from '@icons';
import { useRoute } from '@react-navigation/native';
import { responsiveWidth } from '@utils';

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
            width={100}
            height={100}
          />
          <Pressable>
            <View style={mystyles_profile.Edit_square}>
              <CommonImage
                sourceType="localSvg"
                svgSource="edit_square"
                color="red"
                height={15}
                width={15}
              />
            </View>
          </Pressable>
        </View>

        <View>
          <CommonText content="Customer ID" />
          <View style={mystyles_profile.input_container}>
            <View style={mystyles_profile.inputrow}>
              <CommonImage
                sourceType="localSvg"
                svgSource="phone"
                width={20}
                height={20}
              />
              <CommonText content={phone} />
              <CommonImage
                sourceType="localSvg"
                svgSource="verified"
                width={20}
                height={20}
                moreStyles={{ marginLeft: responsiveWidth(40) }}
              />
            </View>
          </View>
        </View>
        <View>
          <CommonText content="Full Name" />
          <View style={mystyles_profile.input_container}>
            <View style={mystyles_profile.inputrow}>
              <CommonImage
                sourceType="localSvg"
                svgSource="name"
                width={20}
                height={20}
              />
              <CommonText content={name} />
            </View>
          </View>
        </View>
        <View>
          <CommonText content="Email Address" />
          <View style={mystyles_profile.input_container}>
            <View style={mystyles_profile.inputrow}>
              <CommonImage
                sourceType="localSvg"
                svgSource="emailinput"
                width={20}
                height={20}
              />
              <CommonText content={email} />
            </View>
          </View>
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
