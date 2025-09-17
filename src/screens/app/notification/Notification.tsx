import React from 'react';
import { View } from 'react-native';
import { CommonBox, CommonHeader } from '@components';
import { NotificationList } from './NotificationList';
import { useNotificationStyles } from './StyleNotification';

export const Notification = () => {
  const Styles = useNotificationStyles();
  return (
    <>
      <CommonHeader title="Notifications" showBackButton />
      <CommonBox moreStyles={Styles.commonbox}>
        <NotificationList
          notifications={[
            {
              id: '1',
              date: '17 Sept, 2025',
              time: '10:00pm',
              message:
                'Reminder: Your subscription is about to expire in 5 days.',
            },
            {
              id: '2',
              date: '21 May, 2025',
              time: '9:00am',
              message: 'Order #1234 has been shipped!',
            },
            {
              id: '3',
              date: '17 Sept, 2025',
              time: '10:00pm',
              message:
                'Reminder: Your subscription is about to expire in 5 days.',
            },
          ]}
        />
      </CommonBox>
    </>
  );
};
