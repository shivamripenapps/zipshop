import React, { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { WalletStyle } from './WalletStyle';
import { CommonHeader, CommonText, CommonImage } from '@components';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '@themes';
import { responsiveFontSize, responsiveHeight } from '@utils';
import { TransactionItem } from './WalletComponent';
import { IconTypes } from '@icons';
import { ScrollView } from 'react-native-gesture-handler';

const transactions = [
  {
    id: 1,
    type: 'Reward',
    time: '2025-01-17T03:24:00',
    amount: 10,
    icon: 'reward_icon',
  },
  {
    id: 2,
    type: 'Reward',
    time: '2025-01-25T03:24:00',
    amount: 15,
    icon: 'reward_icon',
  },
  {
    id: 3,
    type: 'Reward',
    time: '2025-02-18T03:24:00',
    amount: 10,
    icon: 'reward_icon',
  },
  {
    id: 4,
    type: 'Reward',
    time: '2025-02-25T03:24:00',
    amount: 10,
    icon: 'reward_icon',
  },
  {
    id: 5,
    type: 'Order',
    time: '2025-03-05T03:24:00',
    amount: 20,
    icon: 'order_box',
  },
];

const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const MyWallet: React.FC = () => {
  const { theme } = useTheme();
  const styles = WalletStyle();
  const [openMonth, setOpenMonth] = useState<string | null>(null);

  // 🟢 Group transactions by month-year
  const groupedTransactions = useMemo(() => {
    const map: Record<string, typeof transactions> = {};

    transactions.forEach(item => {
      const d = new Date(item.time);
      const key = `${monthNames[d.getMonth()]} ${d.getFullYear()}`;
      if (!map[key]) {
        map[key] = [];
      }
      map[key].push(item);
    });

    // Sort months (latest first)
    return Object.entries(map).sort((a, b) => {
      const dA = new Date(a[1][0].time);
      const dB = new Date(b[1][0].time);
      return dB.getTime() - dA.getTime();
    });
  }, []);

  return (
    <>
      {/* Header */}
      <CommonHeader title="My Wallet" showBackButton={true} />

      {/* Wallet Balance Section */}
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        colors={[theme.colors.refergradient1, theme.colors.refergradient2]}
        style={styles.container}
      />
      <View style={styles.balanceContainer}>
        <View style={styles.balance}>
          <View style={styles.available_balance}>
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
      </View>

      {/* Statement Section */}
      <View style={styles.statement}>
        <CommonText
          content="Statement"
          size={responsiveFontSize(2.2)}
          moreStyle={styles.statement_text}
        />
      </View>
      <ScrollView style={styles.statement}>
        {/* Render grouped months */}
        {groupedTransactions.map(([month, txns]) => {
          return (
            <View key={month}>
              {/* Month dropdown */}
              <Pressable
                style={styles.dropdownContainer}
                onPress={() =>
                  setOpenMonth(openMonth === month ? null : month)
                }>
                <CommonText
                  content={month}
                  size={responsiveFontSize(2)}
                  color={theme.colors.secondary}
                />
                <CommonImage
                  sourceType="localSvg"
                  svgSource={openMonth === month ? 'dropdown' : 'drop'}
                  width={20}
                  height={20}
                />
              </Pressable>

              {/* Transactions for that month */}
              {openMonth === month &&
                txns.map((item: any, index: number) => {
                  return (
                    <TransactionItem
                      key={index?.toString()}
                      type={item.type}
                      amount={item.amount}
                      icon={item.icon as IconTypes}
                      date={item.time}
                    />
                  );
                })}
            </View>
          );
        })}
      </ScrollView>
    </>
  );
};
