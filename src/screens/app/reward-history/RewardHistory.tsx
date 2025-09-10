import React from 'react';
import { View } from 'react-native';
import { CommonBox, CommonHeader } from '@components';
import { useTheme } from '@themes';
import { RewardHistoryStyles } from './Style_RewardHistory';
import { RewardComponent } from './RewardComponent';

export const RewardHistory = () => {
  const { theme } = useTheme();
  const styles = RewardHistoryStyles();

  return (
    <>
      <CommonHeader title="Reward History" showBackButton={true} />
      <CommonBox moreStyles={styles.box}>
        <RewardComponent
          name={'abc'}
          reward={'₹10'}
          date={'Joined on 21 May, 2025'}
        />
        <RewardComponent
          name={'abc'}
          reward={'₹10'}
          date={'Joined on 21 May, 2025'}
        />
        <RewardComponent
          name={'abc'}
          reward={'₹10'}
          date={'Joined on 21 May, 2025'}
        />
        <RewardComponent
          name={'abc'}
          reward={'₹10'}
          date={'Joined on 21 May, 2025'}
        />
        <RewardComponent
          name={'abc'}
          reward={'₹10'}
          date={'Joined on 21 May, 2025'}
        />
      </CommonBox>
    </>
  );
};
