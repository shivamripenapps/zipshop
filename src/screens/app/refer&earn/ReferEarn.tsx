import { CommonBox, CommonHeader, CommonImage, CommonText } from '@components';
import React, { useEffect, useRef } from 'react';
import { View, TouchableOpacity, Animated } from 'react-native';
import { ReferEarnStyles } from './Style_Refer';
import { useTheme } from '@themes';
import LinearGradient from 'react-native-linear-gradient';
import { responsiveHeight } from '@utils';

// ⭐ Small twinkling star component
const Star = ({ x, y, size }: { x: number; y: number; size: number }) => {
  const opacity = useRef(new Animated.Value(0.1)).current;

  useEffect(() => {
    const twinkle = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 3,
          duration: 800 + Math.random() * 1000,
          delay: Math.random() * 1000,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.2,
          duration: 800 + Math.random() * 1000,
          useNativeDriver: true,
        }),
      ]),
    );
    twinkle.start();
    return () => twinkle.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={{
        position: 'absolute',
        top: y,
        left: x,
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: 'white',
        opacity,
      }}
    />
  );
};

export const ReferEarn = () => {
  const styles = ReferEarnStyles();
  const { theme } = useTheme();

  const stars = [
    { x: -5, y: -5, size: 3 },
    { x: 50, y: -10, size: 2 },
    { x: 70, y: 10, size: 3 },
    { x: -10, y: 40, size: 2 },
    { x: 75, y: 60, size: 3 },
  ];

  return (
    <CommonBox>
      <CommonHeader title="Refer & Earn" />
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        colors={[theme.colors.refergradient1, theme.colors.refergradient2]}
        style={styles.container}>
        <View style={styles.content}>
          <View style={{ flexDirection: 'column' }}>
            <CommonText
              content="Share & Earn"
              size={20}
              color={theme.colors.primary}
            />
            <View style={{ marginTop: 6 }}>
              <CommonText
                content={
                  'Share Zipshop to your\nbusinessmen friend & win money'
                }
                size={14}
                color={theme.colors.primary}
              />
            </View>
          </View>

          <View style={{ position: 'relative', width: 80, height: 80 }}>
            <CommonImage
              sourceType="localSvg"
              svgSource="gift"
              width={60}
              height={60}
              moreStyles={{ alignSelf: 'center', marginTop: 10 }}
            />

            {stars.map((s, i) => (
              <Star key={i} {...s} />
            ))}
          </View>
        </View>
      </LinearGradient>

      <TouchableOpacity style={styles.referContainer}>
        <View style={styles.moneyContainer}>
          <CommonImage
            sourceType="localSvg"
            svgSource="coin"
            width={42}
            height={42}
          />
          <View
            style={{
              flexDirection: 'column',
              marginLeft: 10,
            }}>
            <CommonText
              content="TOTAL REWARD"
              color={theme.colors.subtext}
              size={12}
              moreStyle={{ marginBottom: responsiveHeight(0.5) }}
            />
            <CommonText
              content="₹150"
              color={theme.colors.secondary}
              size={18}
            />
          </View>
          <LinearGradient
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            colors={[theme.colors.gradient11, theme.colors.gradient22]}
            style={styles.linear}>
            <CommonImage
              sourceType="localSvg"
              svgSource="arrowright_gradient"
              width={20}
              height={20}
            />
          </LinearGradient>
        </View>
      </TouchableOpacity>

      <View style={styles.container2}>
        <CommonText
          content={'Refer to your friend and get a\nCash reward of ₹100'}
          size={20}
          color={theme.colors.secondary}
          moreStyle={{ textAlign: 'center' }}
        />
        <View style={{ marginTop: responsiveHeight(2) }}>
          <CommonText
            content={
              'Share this link with your friend and after they install,\nboth of you will get ₹100  cash reward.'
            }
            size={14}
            color={theme.colors.subtext}
            moreStyle={{ textAlign: 'center', justifyContent: 'center' }}
          />
        </View>
      </View>

      <View style={styles.referralCodeBox}>
        <CommonText
          content={'YOUR REFERRAL CODE'}
          size={16}
          color={theme.colors.secondary}
          moreStyle={{ textAlign: 'center' }}
        />
        <View style={styles.codeBox}>
          <CommonText
            content={'ABCDEF'}
            size={20}
            color={theme.colors.secondary}
            // moreStyle={{ textAlign: 'center' }}
          />
          <CommonImage
            sourceType="localSvg"
            svgSource="referralcode"
            width={20}
            height={20}
          />
        </View>
      </View>

      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        colors={[theme.colors.gradient11, theme.colors.gradient22]}
        style={styles.gradient_container}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-evenly',
            gap: 22,
            paddingHorizontal: responsiveHeight(1),
          }}>
          <View
            style={{
              flexDirection: 'column',
              gap: 10,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <CommonImage
              sourceType="localSvg"
              svgSource="copy"
              width={20}
              height={20}
            />
            <CommonText
              content={'Copy Link'}
              color={theme.colors.textMain}
              moreStyle={{ textAlign: 'center', justifyContent: 'center' }}
            />
          </View>
          <View style={styles.line} />
          <View
            style={{
              flexDirection: 'column',
              gap: 10,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <CommonImage
              sourceType="localSvg"
              svgSource="register"
              width={20}
              height={20}
            />
            <CommonText
              content={'Friend registered\nsuccessfully'}
              color={theme.colors.textMain}
              moreStyle={{ textAlign: 'center', justifyContent: 'center' }}
            />
          </View>
          <View style={styles.line} />
          <View
            style={{
              flexDirection: 'column',
              gap: 10,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <CommonImage
              sourceType="localSvg"
              svgSource="earncash"
              width={20}
              height={20}
            />
            <CommonText
              content={'Earn cash\nrewards'}
              color={theme.colors.textMain}
              moreStyle={{ textAlign: 'center', justifyContent: 'center' }}
            />
          </View>
        </View>
      </LinearGradient>

      <TouchableOpacity style={styles.button}>
        <CommonText
          content={'Refer Friends'}
          color={theme.colors.primary}
          size={16}
          moreStyle={styles.buttonText}
        />
      </TouchableOpacity>
    </CommonBox>
  );
};
