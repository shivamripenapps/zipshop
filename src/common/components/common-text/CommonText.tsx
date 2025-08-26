import * as React from 'react';
import { Text } from 'react-native';
import type { FontTypes } from '@fonts';
//import {} from 'react-i18next';
import * as Fonts from '@fonts';
import { IconTypes } from '@icons';
//import { useTheme } from '@themes';

type Props = {
  content: string;
  color?: string;
  size?: number;
  lineHeight?: number;
  fontType?: FontTypes;
  moreStyle?: {};
  otherProps?: any;
  children?: React.ReactNode;
  // leftIcon?: IconTypes;
  // leftIconWidth?: number;
  // leftIconHeight?: number;
  //   rightIcon?: IconTypes;
  // rightIconWidth?: number;
  // rightIconHeight?: number;
};

export const CommonText: React.FC<Props> = ({
  content,
  color = 'black', // Default to the key 'black'
  size = 14, // Default size
  lineHeight = size + 5, // Default line height
  fontType = Fonts.Inter_18ptBold, // Default to VelaSans_Medium
  moreStyle = {},
  otherProps,
  children = null,
  //   leftIcon,
  // leftIconWidth = 3.5,
  // leftIconHeight = 3.5,
  //   rightIcon,
  // rightIconHeight = 3.5,
  // rightIconWidth = 3.5,
}) => {
  //const { theme } = useTheme();
  // const { selectedLang } = useSelector((state: RootState) => state.lang);
  // const updatedContent =
  //   selectedLang === 'en'
  //     ? content
  //     : LangList?.hasOwnProperty(content)
  //     ? LangList[content as keyof typeof LangList][
  //         selectedLang === 'en' ? 0 : 1
  //       ]
  //     : content;

  // const textColor = getColor(String(color ?? 'black'), theme);

  return (
    <Text
      style={[
        { color },
        { fontSize: size, lineHeight: lineHeight },
        { fontFamily: Fonts[fontType as keyof typeof Fonts] || fontType },
        moreStyle,
      ]}
      {...otherProps}>
      {content}
      {children}
    </Text>
  );
};
