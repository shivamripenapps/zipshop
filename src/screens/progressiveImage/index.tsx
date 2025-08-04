import { View } from 'react-native';
import { CommonImage } from '@components';

export const ProgressiveImage = () => {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <CommonImage
        sourceType="url"
        source="https://picsum.photos/id/237/536/354"
        width={100}
        height={100}
      />
      <CommonImage
        sourceType='localSvg'
        svgSource='placeholder'
        width={100}
        height={100}
        moreStyles={{marginTop: 20}}
      />
    </View>
  );
};
