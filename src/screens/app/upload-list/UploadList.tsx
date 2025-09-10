import React from 'react';
import {
  ButtonBottom,
  CommonBox,
  CommonHeader,
  CommonImage,
  CommonText,
} from '@components';
import { Pressable, View } from 'react-native';
import { useTheme } from '@themes';
import { UploadListStyles } from './StyleUpload';
import { IconBackground } from 'src/common/components/icon-background/IconBack';
import { responsiveFontSize, responsiveWidth } from '@utils';
import LinearGradient from 'react-native-linear-gradient';

export const UploadList = () => {
  const { theme } = useTheme();
  const styles = UploadListStyles();
  return (
    <>
      <CommonHeader title="Upload Order List" showBackButton={true} />
      <CommonBox moreStyles={styles.container}>
        <View style={styles.uploadHeader}>
          <CommonText content="Upload Your Order List Now" size={20} />
          <CommonText
            content="Get Started by Adding Your Products Instantly"
            color={theme.colors.subheading}
            moreStyle={styles.upload_subtext}
            size={16}
          />
        </View>
        <View style={styles.uploadBox}>
          <Pressable style={styles.pictureView}>
            <LinearGradient
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              colors={[theme.colors.wishlist1, theme.colors.wishlist1]}
              style={styles.picture}>
              <CommonImage
                sourceType="localSvg"
                svgSource="uploadcamera"
                width={responsiveWidth(6)}
                height={responsiveWidth(6)}
              />
            </LinearGradient>
            <CommonText
              content="Camera"
              size={14}
              moreStyle={styles.upload_label}
              color={theme.colors.textMain}
            />
          </Pressable>

          <View style={styles.VerticalRule} />

          <Pressable style={styles.pictureView}>
            <LinearGradient
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              colors={[theme.colors.wishlist1, theme.colors.wishlist1]}
              style={styles.picture}>
              <CommonImage
                sourceType="localSvg"
                svgSource="upload_picture"
                width={responsiveWidth(6)}
                height={responsiveWidth(6)}
              />
            </LinearGradient>
            <CommonText
              content="Gallery"
              moreStyle={styles.upload_label}
              color={theme.colors.textMain}
            />
          </Pressable>
        </View>

        <View style={styles.uploadlist}>
          <CommonImage
            sourceType="localSvg"
            svgSource="vector_upload"
            width={responsiveWidth(6)}
            height={responsiveWidth(6)}
            moreStyles={styles.uploadlist_icon}
          />
          <View style={styles.upload_text}>
            <CommonText content="Upload Your Product List" size={16} />
            <CommonText
              content="Take a photo or upload an image of your prescription."
              color={theme.colors.subheading}
              moreStyle={styles.upload_list_subtext}
              size={14}
            />
          </View>
        </View>
        {/* <View style={styles.HorizontalRule} /> */}
        <View style={styles.uploadlist}>
          <CommonImage
            sourceType="localSvg"
            svgSource="vector_upload"
            width={responsiveWidth(6)}
            height={responsiveWidth(6)}
            moreStyles={styles.uploadlist_icon}
          />
          <View style={styles.upload_text}>
            <CommonText content="Our Team Reviews It" size={16} />
            <CommonText
              content="Our zipshop team will carefully review the prescription details."
              color={theme.colors.subheading}
              moreStyle={styles.upload_list_subtext}
              size={14}
            />
          </View>
        </View>
        {/* <View style={styles.HorizontalRule} /> */}
        <View style={styles.uploadlist}>
          <CommonImage
            sourceType="localSvg"
            svgSource="vector_upload"
            width={responsiveWidth(6)}
            height={responsiveWidth(6)}
            moreStyles={styles.uploadlist_icon}
          />
          <View style={styles.upload_text}>
            <CommonText content="Review & Proceed to Checkout" size={16} />
            <CommonText
              content="Check your cart and complete the purchase at your convenience."
              color={theme.colors.subheading}
              moreStyle={styles.upload_list_subtext}
              size={14}
            />
          </View>
        </View>
      </CommonBox>
      <ButtonBottom
        title="Submit"
        onPress={() => console.log('Submit pressed ✅')}
      />
    </>
  );
};
