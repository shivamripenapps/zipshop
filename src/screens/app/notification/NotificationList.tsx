import React from 'react';
import { View } from 'react-native';
import { CommonText } from '@components';
import { NotificationBar } from './component/NotificationBar';
import { useTheme } from '@themes';
import { useNotificationStyles } from '../../app/notification/StyleNotification';

type Notification = {
  id: string;
  date: string;
  time: string;
  message: string;
};

type Props = {
  notifications: Notification[];
};

export const NotificationList: React.FC<Props> = ({ notifications }) => {
  const { theme } = useTheme();
  const styles = useNotificationStyles();
  // Group notifications by date
  const grouped = notifications.reduce(
    (acc: Record<string, Notification[]>, item) => {
      if (!acc[item.date]) acc[item.date] = [];
      acc[item.date].push(item);
      return acc;
    },
    {},
  );

  return (
    <View>
      {Object.keys(grouped).map(date => (
        <View key={date} style={styles.notify_container}>
          <CommonText content={date} size={14} moreStyle={styles.date_style} />

          {grouped[date].map(n => (
            <NotificationBar key={n.id} time={n.time} message={n.message} />
          ))}
        </View>
      ))}
    </View>
  );
};
