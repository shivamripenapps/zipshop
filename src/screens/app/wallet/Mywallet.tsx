import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { WalletStyle } from './WalletStyle';
import { CommonHeader, CommonText, CommonBox, CommonImage } from '@components';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '@themes';
import { responsiveFontSize, responsiveHeight } from '@utils';
import { WalletComponent } from './WalletComponent';
export const MyWallet: React.FC = () => {
  const { theme } = useTheme();
  const styles = WalletStyle();
  return (
    <CommonBox>
      <CommonHeader title="My Wallet" showBackButton={true} />
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        colors={[theme.colors.refergradient1, theme.colors.refergradient2]}
        style={styles.container}
      />
      <TouchableOpacity style={styles.balanceContainer}>
        <View style={styles.balance}>
          <View
            style={{
              flexDirection: 'column',
              marginLeft: 10,
            }}>
            <CommonText
              content="Available Balance"
              color={theme.colors.subtext}
              size={12}
              moreStyle={{ marginTop: responsiveHeight(1.3) }}
            />
            <CommonText
              content="₹832"
              color={theme.colors.secondary}
              size={responsiveFontSize(3.4)}
              moreStyle={{ marginTop: responsiveHeight(0.3) }}
            />
          </View>
          <CommonImage
            sourceType="localSvg"
            svgSource="balance"
            width={70}
            height={70}
          />
        </View>
      </TouchableOpacity>
      <View style={styles.statement}>
        <CommonText
          content="Statement"
          // color={theme.colors.primary}
          size={responsiveFontSize(2.2)}
          moreStyle={{ marginTop: responsiveHeight(3) }}
        />
      </View>
      <WalletComponent icon={'order_box'} heading="Reward" date= "12-12-2022"/>
    </CommonBox>
  );
};
