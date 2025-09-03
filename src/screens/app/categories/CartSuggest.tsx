import { CommonButton, CommonImage } from '@components';
import { useTheme } from '@themes';
import { Pixelate, responsiveHeight, responsiveWidth } from '@utils';
import { Text, View } from 'react-native';

export const CartSuggest = () => {
  const { theme } = useTheme();
  return (
    <View
      style={{
        height: 80,
        width: '100%',
        borderWidth: 1,
        borderColor: theme.colors.cellLine,
        borderRadius: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 5,
        marginTop: responsiveHeight(3),
      }}>
      <View
        style={{
          width: responsiveWidth(30),
          height: '100%',
          flexDirection: 'row',
          alignItems: 'center',
          //   backgroundColor: 'red',
        }}>
        <View
          style={{
            backgroundColor: theme.colors.tertiary,
            width: '50%',
            height: '80%',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 5,
          }}>
          <CommonImage
            sourceType="url"
            source={'https://picsum.photos/id/1/200/300'}
            width={40}
            height={50}
            resizeMode="cover"
          />
        </View>
        <Text
          style={{
            color: theme.colors.subtext,
            marginLeft: 10,
            fontSize: Pixelate.fontPixel(15),
          }}>
          5 Kg
        </Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: responsiveWidth(40),
          backgroundColor: 'red',
          height: '100%',
          //   backgroundColor: 'red',
        }}>
        <Text
          style={{
            color: theme.colors.subtext,
            marginRight: 10,
            fontSize: Pixelate.fontPixel(15),
          }}>
          ₹416
        </Text>
        <CommonButton
          label={'Add'}
          textSize={20}
          textColor={theme.colors.primary}
          width={responsiveWidth(30)}
        />
      </View>
    </View>
  );
};
