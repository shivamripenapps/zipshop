import React from 'react';
import { View, TouchableOpacity, Pressable } from 'react-native';
import { useReturnProductStyles } from '../styles_return';
import { CommonText } from '@components';

type Option = {
  label: string;
  value: string;
};

type Props = {
  options: Option[];
  selectedValue: string;
  onSelect: (value: string) => void;
  moreStyle?: any;
};

export const CustomRadioButton: React.FC<Props> = ({
  options,
  selectedValue,
  onSelect,
  moreStyle = {},
}) => {
  const styles = useReturnProductStyles();
  return (
    <View style={styles.container}>
      {options.map(option => (
        <Pressable
          key={option.value}
          style={[styles.radioContainer]}
          onPress={() => onSelect(option.value)}>
          <View style={[styles.radioCircle, moreStyle]}>
            {selectedValue === option.value && (
              <View style={styles.selectedRb} />
            )}
          </View>
          <CommonText moreStyle={styles.radioText}>{option.label}</CommonText>
        </Pressable>
      ))}
    </View>
  );
};
