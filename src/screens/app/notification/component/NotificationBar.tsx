import React from 'react';
import { View } from 'react-native';
import { CommonText } from '@components';
import { useNotificationStyles } from '../../notification/StyleNotification';
import { IconBackground } from 'src/common/components/icon-background/IconBack';
import { useTheme } from '@themes';

type Props = {
  time: string;
  message: string;
  date: string;
};

export const NotificationBar: React.FC<Props> = ({ time, message }) => {
  const styles = useNotificationStyles();
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.time}>
        <CommonText
          content={time}
          size={12}
          color={theme.colors.productDescription}
        />
      </View>
      {/* Left: Icon + Text */}
      <View style={styles.icon_text}>
        <IconBackground source={'bell_gradient'} />
        <CommonText content={message} size={14} moreStyle={styles.icon_text} />
      </View>
    </View>
  );
};
