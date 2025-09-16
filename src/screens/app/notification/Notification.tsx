import { CommonHeader } from '@components';
import React from 'react';
import { NotificationBar } from './component/NotificationBar';

export const Notification = () => {
  return (
    <>
      <CommonHeader title="Notification" showBackButton={true} />
      <NotificationBar
        time="10:00pm"
        message={'Reminder : Your subscription\nis about to expire in 5 days.'}
        date="20 May, 2025"
      />
      <NotificationBar
        time="10:00pm"
        message={'Reminder : Your subscription\nis about to expire in 5 days.'}
        date="20 May, 2025"
      />
    </>
  );
};
