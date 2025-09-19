import { responsiveWidth } from '@utils';
import React from 'react';
import { Modal, View, Text, Pressable } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '@themes';
import { Logout } from '@icons';
import { CommonButton, CommonImage, CommonText } from '@components';
import { useMyDialogStyles } from '../dialog-box/Dialog_Style';
import { Svg, Path } from 'react-native-svg';
import { responsiveHeight } from '@utils';
import { useNavs } from '@hooks';
import { BlurView } from '@react-native-community/blur';

type Props = {
  visible: boolean;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  onConfirm: () => void;
};

export const DialogBox: React.FC<Props> = ({
  visible,
  setVisible,
  onConfirm,
}) => {
  const { theme } = useTheme();
  const styles = useMyDialogStyles();
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent>
      <View style={styles.overlay}>
        <BlurView
          style={styles.blur}
          blurType={'dark'}
          blurAmount={1}
          reducedTransparencyFallbackColor="rgba(0,0,0,0.5)"
        />
        <View style={styles.container}>
          <Svg
            width={responsiveWidth(100)}
            height={responsiveHeight(5)} // smaller height overall
            style={styles.curveSvg}>
            <Path
              d={`
                  M0,30
                   Q0,0 30,0  
                  H${responsiveWidth(35)}

                  C${responsiveWidth(40)},0 
                  ${responsiveWidth(40)},       
                  ${responsiveHeight(5)} 
                  ${responsiveWidth(50)},
                  ${responsiveHeight(4.9)}
                  
                  C${responsiveWidth(60)},
                  ${responsiveHeight(5)} 
                  ${responsiveWidth(60)},0 
                  ${responsiveWidth(65)},0
                  H${responsiveWidth(100) - 30}
                   Q${responsiveWidth(100)},0 ${responsiveWidth(100)},30
                  V${responsiveHeight(8)}
                  H0 Z
                  `}
              fill="white"
            />
          </Svg>

          <LinearGradient
            colors={[theme.colors.gradient1, theme.colors.gradient2]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.iconWrapper}>
            <CommonImage
              sourceType="localSvg"
              svgSource={'logout'}
              width={26}
              height={26}
            />
          </LinearGradient>
          {/* </View> */}
          {/* Title */}
          <CommonText moreStyle={styles.title}>
            {'Do you want to logout \n from this device?'}
          </CommonText>
          {/* Buttons */}
          <View style={styles.row}>
            <Pressable
              style={[styles.button, styles.yesButton]}
              onPress={onConfirm}>
              <Text style={[styles.btnText, { color: theme.colors.secondary }]}>
                Yes
              </Text>
            </Pressable>
            <CommonButton
              label="No"
              textColor="white"
              textSize={16}
              width={responsiveWidth(45)}
              onPress={() => {
                setVisible(false);
                useNavs.navigate('Profile');
              }}
              moreButtonStyle={styles.noButton}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};
