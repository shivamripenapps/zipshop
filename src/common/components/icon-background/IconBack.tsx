// import React from 'react';

// import { CommonImage } from '@components';
// import { useTheme } from '@themes';
// import LinearGradient from 'react-native-linear-gradient';
// import { responsiveWidth } from '@utils';
// import { IconTypes } from '@icons';

// type Props = {
//   // source: React.ComponentType<any>;
//   source: keyof typeof IconTypes;
//   color?: string;
// };

// export const IconBackground: React.FC<Props> = ({ source }) => {
//   const { theme } = useTheme();
//   return (
//     <LinearGradient
//       start={{ x: 0, y: 0 }}
//       end={{ x: 1, y: 0 }}
//       colors={[theme.colors.gradient11, theme.colors.gradient22]}
//       style={{
//         width: responsiveWidth(10),
//         height: responsiveWidth(10),
//         borderRadius: responsiveWidth(5),
//         backgroundColor: theme.colors.transparent0,
//         alignItems: 'center',
//         justifyContent: 'center',
//       }}>
//       <CommonImage
//         sourceType="localsvg"
//         svgSource={source}
//         width={responsiveWidth(6)}
//         height={responsiveWidth(6)}
//         // color={theme.colors.white}
//       />
//     </LinearGradient>
//   );
// };

import React from 'react';

import { CommonImage } from '@components';
import { useTheme } from '@themes';
import LinearGradient from 'react-native-linear-gradient';
import { responsiveWidth } from '@utils';
import { IconTypes } from '@icons';

type Props = {
  source: keyof typeof IconTypes; // pass the name of the icon
  // color?: string;
};

export const IconBackground: React.FC<Props> = ({ source }) => {
  const { theme } = useTheme();
  return (
    <LinearGradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      colors={[theme.colors.gradient11, theme.colors.gradient22]}
      style={{
        width: responsiveWidth(10),
        height: responsiveWidth(10),
        borderRadius: responsiveWidth(5),
        backgroundColor: theme.colors.transparent0,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <CommonImage
        sourceType="localSvg"
        svgSource={source}
        width={responsiveWidth(6)}
        height={responsiveWidth(6)}
        // color={color ?? theme.colors.white}
      />
    </LinearGradient>
  );
};
