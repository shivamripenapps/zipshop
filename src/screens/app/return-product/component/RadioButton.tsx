import React from 'react';
import { View, TouchableOpacity, Pressable } from 'react-native';
import { useReturnProductStyles } from '../styles_return';
import { CommonText } from '@components';

type Option = {
  label: string;
  value: string;
  addressNo?: number;
};

type Props = {
  options: Option[];
  selectedValue: string;
  onSelect: (value: string) => void;
  address?: boolean;
  moreStyle?: any;
};

export const CustomRadioButton: React.FC<Props> = ({
  options,
  selectedValue,
  onSelect,
  address,
  moreStyle = {},
}) => {
  const styles = useReturnProductStyles();
  return (
    <View style={styles.container}>
      {address
        ? options.map(option => (
            <View style={styles.address}>
              <Pressable
                key={option.value}
                onPress={() => onSelect(option.value)}>
                <View
                  style={[
                    styles.radioCircle,
                    moreStyle,
                    selectedValue === option.value && styles.selected,
                  ]}>
                  {selectedValue === option.value && (
                    <View style={styles.selectedRb} />
                  )}
                </View>
              </Pressable>
              <View style={styles.address_view}>
                <CommonText content={'Address ' + option.addressNo} size={16} />
                <CommonText size={14} moreStyle={styles.address_text}>
                  {option.label}
                </CommonText>
              </View>
            </View>
          ))
        : options.map(option => (
            <Pressable
              key={option.value}
              style={[styles.radioContainer]}
              onPress={() => onSelect(option.value)}>
              <View
                style={[
                  styles.radioCircle,
                  moreStyle,
                  selectedValue === option.value && styles.selected,
                ]}>
                {selectedValue === option.value && (
                  <View style={styles.selectedRb} />
                )}
              </View>
              <CommonText moreStyle={styles.radioText}>
                {option.label}
              </CommonText>
            </Pressable>
          ))}
    </View>
  );
};
