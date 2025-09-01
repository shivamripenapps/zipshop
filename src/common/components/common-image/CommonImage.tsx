// CommonImage.js

import * as React from 'react';
import { Image, ImageStyle, Animated, View } from 'react-native';
import { IconTypes } from '@icons'; // Assuming these are valid component imports
import { Pixelate } from '@utils'; // Assuming this is your utility for responsive sizing
import { useTheme } from '@themes';
import { useImageStyles } from './Styles';
import { SvgProps as SvgNativeProps } from 'react-native-svg';

// import all local images...
import ArrowLeftSvg from '../../../assets/icons/list/arrow_left.svg';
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
import EmailinputSvg from '../../../assets/icons/list/emailinput.svg';
import LockSvg from '../../../assets/icons/list/lock.svg';
import HideSvg from '../../../assets/icons/list/hide.svg';
import SearchSvg from '../../../assets/icons/list/search.svg';
import Notify_bellSvg from '../../../assets/icons/list/notify_bell.svg';
import Home_iconSvg from '../../../assets/icons/list/home_icon.svg';
import LikeSvg from '../../../assets/icons/list/like.svg';
import CartSvg from '../../../assets/icons/list/cart.svg';
import MyProfileSvg from '../../../assets/icons/list/myprofile.svg';
import MyCategoriesSvg from '../../../assets/icons/list/mycategories.svg';
import AdditemSvg from '../../../assets/icons/list/additem.svg';
import MycategoryfocusedSvg from '../../../assets/icons/list/mycategoryfocused.svg';
import HomeunfocusedSvg from '../../../assets/icons/list/homeunfocused.svg';
import WishlistSvg from '../../../assets/icons/list/wishlist.svg';
import MyprofilefocusedSvg from '../../../assets/icons/list/myprofilefocused.svg';
import CartfocusedSvg from '../../../assets/icons/list/cartfocused.svg';
import FavouritefocusedSvg from '../../../assets/icons/list/favouritefocused.svg';
import DeleteSvg from '../../../assets/icons/list/delete.svg';
import BookingSvg from '../../../assets/icons/list/booking.svg';
import LocationSvg from '../../../assets/icons/list/location.svg';
import ArrowRightSvg from '../../../assets/icons/list/arrowRight.svg';
import PrivacySvg from '../../../assets/icons/list/privacy.svg';
import TermsSvg from '../../../assets/icons/list/terms.svg';
import HelpSvg from '../../../assets/icons/list/help.svg';
import HeartSvg from '../../../assets/icons/list/heart.svg';
import EmailIconSvg from '../../../assets/icons/list/emailicon.svg';
import ShareSvg from '../../../assets/icons/list/share_icon.svg';
import HeartCartSvg from '../../../assets/icons/list/heart_cart.svg';
import PhoneSvg from '../../../assets/icons/list/phone.svg';
import UserSvg from '../../../assets/icons/list/user.svg';
import ReferralCodeSvg from '../../../assets/icons/list/referral_code.svg';
import VerifiedSvg from '../../../assets/icons/list/verified.svg';
import AllowLocationSvg from '../../../assets/icons/list/allow_location.svg';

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
const Emailinput: React.FC<SvgProps> = props => <EmailinputSvg {...props} />;
const Lock: React.FC<SvgProps> = props => <LockSvg {...props} />;
const Hide: React.FC<SvgProps> = props => <HideSvg {...props} />;
const Search: React.FC<SvgProps> = props => <SearchSvg {...props} />;
const Notify_bell: React.FC<SvgProps> = props => <Notify_bellSvg {...props} />;
const Home_icon: React.FC<SvgProps> = props => <Home_iconSvg {...props} />;
const Like: React.FC<SvgProps> = props => <LikeSvg {...props} />;
const Cart: React.FC<SvgProps> = props => <CartSvg {...props} />;
const MyProfile: React.FC<SvgProps> = props => <MyProfileSvg {...props} />;
const MyCategories: React.FC<SvgProps> = props => (
  <MyCategoriesSvg {...props} />
);
const Additem: React.FC<SvgProps> = props => <AdditemSvg {...props} />;
const Mycategoryfocused: React.FC<SvgProps> = props => (
  <MycategoryfocusedSvg {...props} />
);
const Homeunfocused: React.FC<SvgProps> = props => (
  <HomeunfocusedSvg {...props} />
);
const Wishlist: React.FC<SvgProps> = props => <WishlistSvg {...props} />;
const Myprofilefocused: React.FC<SvgProps> = props => (
  <MyprofilefocusedSvg {...props} />
);
const Cartfocused: React.FC<SvgProps> = props => <CartfocusedSvg {...props} />;
const Favouritefocused: React.FC<SvgProps> = props => (
  <FavouritefocusedSvg {...props} />
);
const Delete: React.FC<SvgProps> = props => <DeleteSvg {...props} />;
const Booking: React.FC<SvgProps> = props => <BookingSvg {...props} />;
const Location: React.FC<SvgProps> = props => <LocationSvg {...props} />;
const ArrowRight: React.FC<SvgProps> = props => <ArrowRightSvg {...props} />;
const Privacy: React.FC<SvgProps> = props => <PrivacySvg {...props} />;
const Terms: React.FC<SvgProps> = props => <TermsSvg {...props} />;
const Help: React.FC<SvgProps> = props => <HelpSvg {...props} />;
const Heart: React.FC<SvgProps> = props => <HeartSvg {...props} />;
const EmailIcon: React.FC<SvgProps> = props => <EmailIconSvg {...props} />;
const ShareIcon: React.FC<SvgProps> = props => <ShareSvg {...props} />;
const HeartCart: React.FC<SvgProps> = props => <HeartCartSvg {...props} />;
const Phone: React.FC<SvgProps> = props => <PhoneSvg {...props} />;
const User: React.FC<SvgProps> = props => <UserSvg {...props} />;
const ReferralCode: React.FC<SvgProps> = props => (
  <ReferralCodeSvg {...props} />
);
const Verified: React.FC<SvgProps> = props => <VerifiedSvg {...props} />;
const AllowLocation: React.FC<SvgProps> = props => (
  <AllowLocationSvg {...props} />
);

const SVG_COMPONENTS: Record<IconTypes, React.FC<any>> = {
  arrow_left: ArrowLeft,
  arrow_right: ArrowRightSvg,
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
  emailinput: Emailinput,
  lock: Lock,
  hide: Hide,
  search: Search,
  notify_bell: Notify_bell,
  home_icon: Home_icon,
  like: Like,
  cart: Cart,
  myprofile: MyProfile,
  mycategories: MyCategories,
  additem: Additem,
  mycategoryfocused: Mycategoryfocused,
  homeunfocused: Homeunfocused,
  wishlist: Wishlist,
  myprofilefocused: Myprofilefocused,
  cartfocused: Cartfocused,
  favouritefocused: Favouritefocused,
  delete: Delete,
  booking: Booking,
  location: Location,
  arrowRight: ArrowRight,
  privacy: Privacy,
  terms: Terms,
  help: Help,
  heart: Heart,
  emailicon: EmailIcon,
  share_icon: ShareIcon,
  heart_cart: HeartCart,
  phone: Phone,
  user: User,
  referral_code: ReferralCode,
  verified: Verified,
  allow_location: AllowLocation,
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
