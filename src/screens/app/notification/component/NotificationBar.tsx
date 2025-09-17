import React from 'react';
import { View } from 'react-native';
import { CommonText } from '@components';
import { useNotificationStyles } from '../../notification/StyleNotification';
import { IconBackground } from 'src/common/components/icon-background/IconBack';
import { useTheme } from '@themes';

type Props = {
  time: string;
  message: string;
};

export const NotificationBar: React.FC<Props> = ({ time, message }) => {
  const styles = useNotificationStyles();
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      {/* Time */}
      <View style={styles.time}>
        <CommonText
          content={time}
          size={12}
          color={theme.colors.productDescription}
        />
      </View>

      {/* Icon + Message */}
      <View style={styles.icon_text}>
        <IconBackground source={'bell_gradient'} />
        <CommonText
          content={message}
          size={14}
          numberOfLines={2}
          moreStyle={styles.message}
        />
      </View>
    </View>
  );
};
