import React, { useState } from 'react';
import {
  ButtonBottom,
  CommonBox,
  CommonHeader,
  CommonImage,
  CommonText,
} from '@components';
import {
  Pressable,
  View,
  PermissionsAndroid,
  Platform,
  Alert,
  Image,
} from 'react-native';
import { useTheme } from '@themes';
import { UploadListStyles } from './StyleUpload';
import { responsiveWidth, SCREEN_WIDTH } from '@utils';
import LinearGradient from 'react-native-linear-gradient';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';
import { useNavs } from '@hooks';

export const UploadList = () => {
  const { theme } = useTheme();
  const styles = UploadListStyles();
  const [imageUri, setImageUri] = useState<string | null>(null);

  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'We need access to your camera to take pictures',
          buttonPositive: 'OK',
        },
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const openCamera = async () => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      Alert.alert('Permission Denied', 'Camera permission is required.');
      return;
    }

    launchCamera(
      {
        mediaType: 'photo',
        cameraType: 'back',
        saveToPhotos: true,
      },
      response => {
        if (response.didCancel) {
          console.log('User cancelled camera');
        } else if (response.errorCode) {
          console.log('Camera error: ', response.errorMessage);
        } else {
          const uri = response.assets?.[0]?.uri;
          if (uri) {
            setImageUri(uri);
            console.log('Photo: ', uri);
          }
        }
      },
    );
  };

  const openGallery = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
      },
      response => {
        if (response.didCancel) {
          console.log('User cancelled gallery');
        } else if (response.errorCode) {
          console.log('Gallery error: ', response.errorMessage);
        } else {
          const uri = response.assets?.[0]?.uri;
          if (uri) {
            setImageUri(uri);
            console.log('Selected: ', uri);
          }
        }
      },
    );
  };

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
          <Pressable style={styles.pictureView} onPress={openCamera}>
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

          <Pressable style={styles.pictureView} onPress={openGallery}>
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

        {imageUri ? (
          <View style={styles.upload_image}>
            <Image
              source={{ uri: imageUri }}
              style={{ width: 150, height: 150, borderRadius: 10 }}
            />
          </View>
        ) : (
          <>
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
          </>
        )}
      </CommonBox>
      <ButtonBottom
        title="Submit"
        disabled={!imageUri}
        onPress={() => {
          if (imageUri) {
            useNavs.reset({
              index: 0,
              routes: [
                {
                  name: 'BottomTab',
                  state: {
                    routes: [{ name: 'Home', params: { uploadSuccess: true } }],
                  },
                },
              ],
            });
          }
        }}
      />
    </>
  );
};
