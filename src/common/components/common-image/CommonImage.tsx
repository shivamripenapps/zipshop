// CommonImage.js

import * as React from 'react';
import { Image, ImageStyle, Animated, View } from 'react-native';
import { IconTypes } from '@icons'; // Assuming these are valid component imports
import { Pixelate } from '@utils'; // Assuming this is your utility for responsive sizing
import { useTheme } from '@themes';
import { useImageStyles } from './Styles';
import { SvgProps as SvgNativeProps } from 'react-native-svg';
// import all local images...
import ArrowLeftSvg from '../../../assets/icons/list/ArrowLeft.svg';
import CloseSvg from '../../../assets/icons/list/close.svg';
import DownloadSvg from '../../../assets/icons/list/download.svg';
import ErrorNetworkSvg from '../../../assets/icons/list/error_network.svg';
import ErrorSvg from '../../../assets/icons/list/error.svg';
import EyeHideSvg from '../../../assets/icons/list/eye_hide.svg';
import EyeShowSvg from '../../../assets/icons/list/eye_show.svg';
import InfoSvg from '../../../assets/icons/list/info.svg';
import TickSvg from '../../../assets/icons/list/tick.svg';
import WarningSvg from '../../../assets/icons/list/warning.svg';
import PlaceholderSvg from '../../../assets/icons/list/placeholder.svg';
import EmailIconSvg from '../../../assets/icons/list/emailicon.svg';

type SvgProps = SvgNativeProps & {
  width?: string | number;
  height?: string | number;
  style?: ImageStyle;
  color?: string;
};

const ArrowLeft: React.FC<SvgProps> = props => <ArrowLeftSvg {...props} />;
const Close: React.FC<SvgProps> = props => <CloseSvg {...props} />;
const Download: React.FC<SvgProps> = props => <DownloadSvg {...props} />;
const ErrorNetwork: React.FC<SvgProps> = props => (
  <ErrorNetworkSvg {...props} />
);
const Error: React.FC<SvgProps> = props => <ErrorSvg {...props} />;
const EyeHide: React.FC<SvgProps> = props => <EyeHideSvg {...props} />;
const EyeShow: React.FC<SvgProps> = props => <EyeShowSvg {...props} />;
const Info: React.FC<SvgProps> = props => <InfoSvg {...props} />;
const Tick: React.FC<SvgProps> = props => <TickSvg {...props} />;
const Warning: React.FC<SvgProps> = props => <WarningSvg {...props} />;
const Placeholder: React.FC<SvgProps> = props => <PlaceholderSvg {...props} />;
const EmailIcon: React.FC<SvgProps> = props => <EmailIconSvg {...props} />;

const SVG_COMPONENTS: Record<IconTypes, React.FC<any>> = {
  arrowleft: ArrowLeft,
  close: Close,
  download: Download,
  error_network: ErrorNetwork,
  error: Error,
  eye_hide: EyeHide,
  eye_show: EyeShow,
  info: Info,
  tick: Tick,
  warning: Warning,
  placeholder: Placeholder,
  emailicon: EmailIcon,
};

type Props = {
  sourceType: 'url' | 'localNonSvg' | 'localSvg';
  source?: string | number; // Can be a URL string or a require() number
  svgSource?: IconTypes;
  width: string | number;
  height: string | number;
  color?: any;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center';
  moreStyles?: ImageStyle; // Use ImageStyle for better type safety
  duration?: number;
};

export const CommonImage: React.FC<Props> = ({
  sourceType,
  source,
  svgSource,
  width,
  height,
  color = '#000',
  resizeMode = 'contain',
  moreStyles,
  duration = 500,
}): React.JSX.Element | null => {
  // --- Refactor 2: Memoize Animated.Value ---
  // Use useRef to ensure the animated value persists across re-renders.
  const imageAnimated = React.useRef(new Animated.Value(0)).current;
  const { theme } = useTheme();
  const styles = useImageStyles();

  const onImageLoad = () => {
    Animated.timing(imageAnimated, {
      toValue: 1,
      duration: duration,
      useNativeDriver: true,
    }).start();
  };

  // --- Refactor 3: Clean SVG Rendering ---
  if (sourceType === 'localSvg' && svgSource) {
    const SvgComponent = SVG_COMPONENTS[svgSource];
    if (!SvgComponent) {
      console.warn(`SVG source "${svgSource}" not found.`);
      return null;
    }
    return (
      <SvgComponent
        width={Pixelate.widthNormalizer(Number(width))}
        height={Pixelate.heightNormalizer(Number(height))}
        color={color}
        style={moreStyles}
      />
    );
  }

  // Check for `uri` type and if a `thumbnailSource` is provided.
  if (sourceType === 'url' && source) {
    const SvgComponent = SVG_COMPONENTS.placeholder;
    return (
      <View
        style={[styles.container, { width, height } as ImageStyle, moreStyles]}>
        {/* Thumbnail Image */}
        <SvgComponent
          width={'90%'}
          height={'90%'}
          color={theme.colors.denary}
          style={moreStyles}
        />
        {/* High-Resolution Image (fades in on top) */}
        <Animated.Image
          source={{ uri: source as string }}
          style={[styles.image, { opacity: imageAnimated }]}
          onLoad={onImageLoad}
          resizeMode={resizeMode}
        />
      </View>
    );
  }

  // Handle local asset images (e.g., from require('./path/to/image.png'))
  if (sourceType === 'localNonSvg' && source) {
    return (
      <Image
        source={source as any} // Assets are resolved to numbers by the bundler
        resizeMode={resizeMode}
        style={[{ width, height } as ImageStyle, moreStyles]}
      />
    );
  }

  // Fallback if no valid condition is met
  return null;
};
