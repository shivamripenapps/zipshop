import { ButtonBottom, CommonImage, CommonText } from '@components';
import React from 'react';
import { Modal, Pressable, View } from 'react-native';
import { useReturnProductStyles } from '../styles_return';
import { useTheme } from '@themes';
import { responsiveFontSize, SCREEN_WIDTH } from '@utils';
import { ReturnProduct } from './ReturnProduct';
import { ScrollView } from 'react-native-gesture-handler';

type Props = {
  visible: boolean;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  onConfirm: () => void;
};

export const ReturnRequest: React.FC<Props> = ({
  visible,
  setVisible,
  onConfirm,
}) => {
  const { theme } = useTheme();
  const styles = useReturnProductStyles();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={() => setVisible(false)}>
      <View style={styles.overlay}>
        <View style={styles.return_request}>
          {/* Header with title and close */}
          <View style={styles.content}>
            <CommonText
              content="Product Return Request Sent"
              size={responsiveFontSize(2)}
            />
            <Pressable onPress={() => setVisible(false)}>
              <CommonImage
                sourceType="localSvg"
                svgSource="cross"
                width={15}
                height={15}
              />
            </Pressable>
          </View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={styles.scroll_style}>
            <CommonText
              content={
                'Your return request has been successfully sent to the seller.'
              }
              size={17}
              moreStyle={[styles.text, styles.return_heading]}
            />

            {[1, 2].map((item, idx) => (
              <ReturnProduct
                key={idx}
                name="Apple"
                image="https://picsum.photos/id/1/200/300"
                price={100}
                quantity={1}
              />
            ))}

            <View style={styles.send_text}>
              <CommonText
                content={
                  'The seller will review your request and, once\napproved, the return process will be officially\ninitiated.'
                }
                moreStyle={styles.text}
                size={responsiveFontSize(1.8)}
              />
            </View>

            <View style={styles.notify_content}>
              <CommonText
                content={
                  'You can check the live status of your return\nanytime in the Return History section.'
                }
                color={theme.colors.return_text}
                size={responsiveFontSize(1.8)}
                moreStyle={styles.text}
              />
            </View>

            <View>
              <CommonText
                content={
                  "We'll also notify you via email and in-app\nupdates once your request is approved or if any\naction is needed from your side."
                }
                color={theme.colors.return_text}
                size={responsiveFontSize(1.8)}
                moreStyle={styles.text}
              />
            </View>
          </ScrollView>
        </View>
      </View>
      <ButtonBottom title="Continue" onPress={onConfirm} />
    </Modal>
  );
};
