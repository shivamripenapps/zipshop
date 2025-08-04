import React, { useEffect, useState } from 'react';
import { View, Pressable, Keyboard } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useTheme } from '@themes';
import { RootState, hideToast } from '@redux';
// import * as Progress from 'react-native-progress';
import { CommonText, CommonImage } from '@components';
import { useToasterStyles } from './Styles';

export const CommonToaster = () => {
  const [states, setStates] = useState({
    showToaster: false,
    progressValue: 0,
  });
  const { status, type, title, message, duration } = useSelector(
    (store: RootState) => store.toast,
  );
  const { theme } = useTheme();
  const dispatch = useDispatch();
  const toasterStyles = useToasterStyles();

  useEffect(() => {
    setStates(prev => ({
      ...prev,
      showToaster: Boolean(status),
      progressValue: 1,
    }));

    if (status) {
      Keyboard.dismiss();
      setTimeout(() => {
        dispatch(hideToast());
      }, duration);
    }
  }, [status, dispatch, duration]);

  if (!states.showToaster) {
    return null;
  }

  return (
    <View style={toasterStyles.mainContainer}>
      <Pressable
        style={toasterStyles.toastContainer}
        onPress={() => dispatch(hideToast())}>
        <View style={toasterStyles.toastContainerPosition}>
          {/* {type === 'error' ? (
            <CommonImage
              sourceType="svg"
              svgSource="phone" // add error icon and pass the name here...
              width={22}
              height={22}
              color={theme.colors.secondary}
            />
          ) : type === 'success' ? (
            <CommonImage
              sourceType="svg"
              svgSource="phone" // add error icon and pass the name here...
              width={2}
              height={22}
              color={theme.colors.secondary}
            />
          ) : type === 'info' ? (
            <CommonImage
              sourceType="svg"
              svgSource="phone" // add error icon and pass the name here...
              width={22}
              height={22}
              color={theme.colors.secondary}
            />
          ) : type === 'warn' ? (
            <CommonImage
              sourceType="svg"
              svgSource="phone" // add error icon and pass the name here...
              width={22}
              height={22}
              color={theme.colors.secondary}
            />
          ) : null} */}
          <View style={toasterStyles.toastContentContainer}>
            {/* {title !== '' ? (
              <CommonText
                content={title}
                color={theme.colors.tertiary}
                size={18}
                fontType={'VelaSans_Bold'}
                moreStyle={toasterStyles.toastTitle}
              />
            ) : null} */}
            {message !== '' ? (
              <CommonText
                content={message}
                color={theme.colors.tertiary}
                size={14}
                fontType={'InterLight'}
                moreStyle={[
                  toasterStyles.toastTitle,
                  toasterStyles.toastMessage,
                ]}
              />
            ) : null}
          </View>
        </View>
        {/* <View style={toasterStyles.toastCloseButton}>
          <CommonImage
            sourceType="svg"
            svgSource="close" // add close icon and pass the name here...
            width={14}
            height={14}
            color={theme.colors.tertiary}
          />
        </View> */}
        {/* <Progress.Bar
            animated={states.showToaster}
            animationType="timing"
            progress={states.progressValue}
            width={Pixelate.screenWidth / 1.11}
            style={{
              position: 'absolute',
              bottom: 0,
              height: 5,
            }}
            color={
              type === 'success'
                ? DefaultTheme.colors.neon2
                : type === 'info'
                ? DefaultTheme.colors.info
                : type === 'error'
                ? DefaultTheme.colors.red
                : type === 'warn'
                ? DefaultTheme.colors.yellow
                : ''
            }
            unfilledColor={DefaultTheme.colors.transparent}
            borderColor={DefaultTheme.colors.black}
            borderRadius={0}
          /> */}
      </Pressable>
    </View>
  );
};
