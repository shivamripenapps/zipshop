import React from 'react';
import { Modal, Pressable, View } from 'react-native';
import { useStyles } from './Styles';
import { CommonImage, CommonText } from '@components';
import { useTheme } from '@themes';
import * as ImagePicker from 'react-native-image-picker';

const imgOptions = {
  saveToPhotos: true,
  selectionLimit: 1,
  mediaType: 'photo',
  includeBase64: false,
  cameraType: 'front',
  quality: 0.5,
};

type Props = {
  isVisible: boolean;
  onPressClose: () => void;
  onSelectImage: (val: any) => void;
};

export const CommonImagePickerModal: React.FC<Props> = ({
  isVisible = false,
  onPressClose,
  onSelectImage,
}) => {
  const styles = useStyles();
  const { theme } = useTheme();

  const onButtonPress = async (type: string, options: any) => {
    if (type === 'capture') {
      const res = await ImagePicker.launchCamera(options);
      //console.log('#>> res :camera: ', res);
      onSelectImage(res?.assets?.[0]);
    } else {
      const res = await ImagePicker.launchImageLibrary(options);
      //console.log('#>> res :gallery: ', res);
      onSelectImage(res?.assets?.[0]);
    }
  };

  if (!isVisible) {
    return <></>;
  }

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="slide"
      onRequestClose={onPressClose}
      statusBarTranslucent>
      <Pressable style={styles.container} onPress={onPressClose}>
        <View style={styles.bottomContainer}>
          <View style={styles.cameraContainer}>
            <Pressable
              style={styles.btnContainer}
              onPress={() => onButtonPress('capture', imgOptions)}>
              <View style={styles.cameraIconContainer}>
                <CommonImage
                  sourceType="svg"
                  svgSource="camera"
                  width={30}
                  height={30}
                  color={theme.colors.secondary}
                />
              </View>
            </Pressable>

            <CommonText
              content="CAMERA"
              color={theme.colors.secondary}
              size={12}
              moreStyle={styles.label}
            />
          </View>
          <View style={styles.galleryContainer}>
            <Pressable
              style={styles.btnContainer}
              onPress={() => onButtonPress('gallery', imgOptions)}>
              <View style={styles.galleryIconContainer}>
                <CommonImage
                  sourceType="svg"
                  svgSource="gallery"
                  width={30}
                  height={30}
                  color={theme.colors.secondary}
                />
              </View>
            </Pressable>
            <CommonText
              content="GALLERY"
              color={theme.colors.secondary}
              size={12}
              moreStyle={styles.label}
            />
          </View>
        </View>
      </Pressable>
    </Modal>
  );
};
