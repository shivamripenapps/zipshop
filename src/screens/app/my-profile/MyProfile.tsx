import React from 'react';
import {
  BottomButton,
  CommonBox,
  CommonButton,
  CommonHeader,
  CommonInput,
  CommonText,
} from '@components';
import { View, Image, Pressable, Text } from 'react-native';
import { useMyProfileStyles } from './Myprofile_styles';
import { useTheme } from '@themes';
import { Delete_white, Edit_square } from '@icons';
import {
  responsiveWidth,
  responsiveHeight,
  responsiveFontSize,
  UtilsFunc,
} from '@utils';

type Prop = {
  url: string;
};
export const MyProfile: React.FC<Prop> = ({ url }) => {
  const mystyles_profile = useMyProfileStyles();
  const { theme } = useTheme();

  return (
    <>
      <CommonBox>
        <CommonHeader
          title="My Profile"
          icon1={Delete_white}
          showBackButton={true}
        />
        <View style={mystyles_profile.profile_view}>
          <Image
            source={{ uri: url }}
            style={mystyles_profile.myprofile_avatar}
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
            content="123456789"
            moreStyle={mystyles_profile.input_container}
          />
          <CommonText content="Full Name" />
          <CommonText
            content="123456789"
            moreStyle={mystyles_profile.input_container}
          />
          <CommonText content="Email Address" />

          <CommonText
            content="123456789"
            moreStyle={mystyles_profile.input_container}
          />
          {/* <BottomButton
            label="Submit"
            onPress={() => console.log('Submit pressed ✅')}
          /> */}
        </View>
      </CommonBox>

      {/* bottom button */}
      <BottomButton
        title="Save & Update"
        onPress={() => console.log('Submit pressed ✅')}
      />
    </>
  );
};
