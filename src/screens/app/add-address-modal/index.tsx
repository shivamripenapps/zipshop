import React, { useState } from 'react';
import {
  Modal,
  View,
  TextInput,
  Pressable,
  StyleSheet,
  Platform,
} from 'react-native';
import { CommonText, CommonImage } from '@components';
import { Pixelate } from '@utils';
import { useTheme } from '@themes';
import { useAddAddressModalStyles } from './style';
import { IconBackground } from 'src/common/components/icon-background/IconBack';

type Props = {
  visible: boolean;
  onClose: () => void;
  onPress: () => void;
};

export function AddAddressModal({ visible, onClose, onPress }: Props) {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const recentSearches = [
    {
      id: '1',
      name: '63, Noida Road',
      address: 'D Block, sector 63, Noida, Uttar Pradesh, India',
      distance: '2.4 km',
    },
    {
      id: '2',
      name: '63, Noida Road',
      address: 'D Block, sector 63, Noida, Uttar Pradesh, India',
      distance: '5.9 km',
    },
  ];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const styles = useAddAddressModalStyles();

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      statusBarTranslucent
      onRequestClose={onClose}>
      <View style={styles.mainContainer}>
        <View style={styles.dimOverlay} pointerEvents="none" />

        <View style={styles.container} pointerEvents="box-none">
          <Pressable style={styles.closeButton} onPress={onClose}>
            <CommonImage
              sourceType="localSvg"
              svgSource={'close'}
              width={20}
              height={20}
            />
          </Pressable>

          <View style={styles.card} pointerEvents="auto">
            <View style={styles.searchContainer}>
              <CommonImage
                sourceType="localSvg"
                svgSource="search_new"
                width={20}
                height={20}
                moreStyles={styles.searchIcon}
              />

              <TextInput
                style={styles.searchInput}
                placeholder="Search for you location, area"
                placeholderTextColor={theme.colors.productDescription}
                value={searchQuery}
                onChangeText={handleSearch}
              />
            </View>

            <Pressable style={styles.currentLocationButton}>
              <CommonImage
                sourceType="localSvg"
                svgSource="current_location"
                width={20}
                height={20}
                moreStyles={styles.locationIcon}
              />

              <CommonText
                content="Use my current Location"
                size={Pixelate.fontPixel(16)}
                color={theme.colors.gradient1}
              />
            </Pressable>

            <View style={styles.recentSection}>
              {recentSearches.length === 0 ? (
                <CommonText
                  content="Recent Search"
                  size={Pixelate.fontPixel(13)}
                  color={theme.colors.text2}
                  moreStyle={styles.recentTitle}
                />
              ) : (
                recentSearches.map(item => (
                  <Pressable
                    key={item.id}
                    style={styles.recentItem}
                    onPress={() => {
                      onPress();
                    }}>
                    <View style={styles.recentItemIconContainer}>
                      <IconBackground
                        source="address"
                        backgroundHeight={8}
                        backgroundWidth={8}
                        iconWidth={4}
                        iconHeight={4}
                      />

                      <CommonText content={item.distance} />
                    </View>

                    <View style={styles.recentItemText}>
                      <CommonText
                        content={item.name}
                        size={Pixelate.fontPixel(15)}
                        color={theme.colors.textMain}
                        moreStyle={styles.recentItemName}
                      />
                      <CommonText
                        content={item.address}
                        size={Pixelate.fontPixel(14)}
                        color={theme.colors.subtext}
                        moreStyle={styles.recentItemAddress}
                      />
                    </View>
                  </Pressable>
                ))
              )}
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}
