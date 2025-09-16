import { CommonBox, CommonHeader, CommonImage, CommonText } from '@components';
import { SCREEN_WIDTH } from '@utils';
import { Text, View } from 'react-native';
import { useOngoingDetailsStyles } from './style';
import { useTheme } from '@themes';

export const OngoingDetails = () => {
  const styles = useOngoingDetailsStyles();
  const { theme } = useTheme();
  return (
    <>
      <CommonHeader title="Order Details" showBackButton={true} />
      <CommonBox>
        <View style={styles.header}>
          <CommonImage
            sourceType="localSvg"
            svgSource="order_ongoing"
            width={24}
            height={24}
          />
          <CommonText
            content="Delivered on Mon, 02 May 2025"
            size={16}
            color={theme.colors.primary}
          />
        </View>
        {/* ghjbknlm,;mknjbh */}
        <View style={styles.container1}>
          {/* Order Status */}
          <View style={styles.row}>
            <CommonText
              content="Order Status"
              size={16}
              color={theme.colors.text2}
            />
            <CommonText
              content="Pending"
              size={16}
              color={theme.colors.vividOrange}
              moreStyle={styles.value}
            />
          </View>

          {/* Order Place */}
          <View style={styles.row}>
            <CommonText
              content="Order Place"
              size={16}
              color={theme.colors.text2}
            />

            <CommonText
              content="01 May 2025"
              size={16}
              color={theme.colors.text2}
              moreStyle={styles.value}
            />
          </View>

          <View style={styles.row}>
            <CommonText
              content="Payment Status"
              size={16}
              color={theme.colors.text2}
            />
            <View style={styles.paidBadge}>
              <CommonText
                content="Paid"
                size={16}
                color={theme.colors.sickGreen}
                moreStyle={styles.paidText}
              />
            </View>
          </View>
        </View>
      </CommonBox>
    </>
  );
};
