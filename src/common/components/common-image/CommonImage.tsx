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
import Arrow_rightSvg from '../../assets/icons/list/arrow_right.svg';
import PrivacySvg from '../../../assets/icons/list/privacy.svg';
import TermsSvg from '../../../assets/icons/list/terms.svg';
import HelpSvg from '../../../assets/icons/list/help.svg';
import HeartSvg from '../../../assets/icons/list/heart.svg';
import EmailIconSvg from '../../../assets/icons/list/emailicon.svg';
import ShareSvg from '../../../assets/icons/list/share_icon.svg';
import HeartCartSvg from '../../../assets/icons/list/heart_cart.svg';
import Heart_focusedSvg from '../../../assets/icons/list/heart_focused.svg';
// import PhoneSvg from '../../../assets/icons/list/phone.svg';
import EmailSvg from '../../../assets/icons/list/email.svg';
import ReferSvg from '../../../assets/icons/list/refer.svg';
import ProductSvg from '../../../assets/icons/list/product.svg';
import ReferfocusedSvg from '../../../assets/icons/list/referfocused.svg';
import Search_newSvg from '../../../assets/icons/list/search_new.svg';
import Privacy_gradientSvg from '../../../assets/icons/list/privacy_gradient.svg';
import Privacy_redSvg from '../../../assets/icons/list/privacy_red.svg';
import Terms_condnSvg from '../../../assets/icons/list/terms_condn.svg';
import ContactSvg from '../../../assets/icons/list/contact.svg';
import AddressSvg from '../../../assets/icons/list/address.svg';
import MyorderSvg from '../../../assets/icons/list/myorder.svg';
import MylistSvg from '../../../assets/icons/list/mylist.svg';
import Acc_arrowSvg from '../../../assets/icons/list/acc_arrow.svg';
import Product_focusedSvg from '../../../assets/icons/list/product_focused.svg';
import Home_focusedSvg from '../../../assets/icons/list/home_focused.svg';
import Home_unfocusedSvg from '../../../assets/icons/list/home_unfocused.svg';
import Edit_squareSvg from '../../../assets/icons/list/edit_square.svg';
import Delete_whiteSvg from '../../../assets/icons/list/delete_white.svg';
import Verify_userSvg from '../../../assets/icons/list/verify_user.svg';
import LogoutSvg from '../../../assets/icons/list/logout.svg';
import DeliveryIconSvg from '../../../assets/icons/list/delivery_icon.svg';
import Upload_fileSvg from '../../../assets/icons/list/upload_file.svg';
import PhoneSvg from '../../../assets/icons/list/phone.svg';
import UserSvg from '../../../assets/icons/list/user.svg';
import ReferralCodeSvg from '../../../assets/icons/list/referral_code.svg';
import VerifiedSvg from '../../../assets/icons/list/verified.svg';
import AllowLocationSvg from '../../../assets/icons/list/allow_location.svg';
import Delivery_newSvg from '../../../assets/icons/list/delivery_new.svg';
import SwiggySvg from '../../../assets/icons/list/swiggy.svg';
import Arrow_downSvg from '../../../assets/icons/list/arrow_down.svg';
import Bell_whiteSvg from '../../../assets/icons/list/bell_white.svg';
import WalletSvg from '../../../assets/icons/list/wallet.svg';
import Upload_arrowSvg from '../../../assets/icons/list/upload_arrow.svg';
import Edit_squareRedSvg from '../../../assets/icons/list/edit_squareRed.svg';
import UploadcameraSvg from '../../../assets/icons/list/uploadcamera.svg';
import Upload_pictureSvg from '../../../assets/icons/list/upload_picture.svg';
import Vector_uploadSvg from '../../../assets/icons/list/vector_upload.svg';
import CoinSvg from '../../../assets/icons/list/coin.svg';
import Arrowright_gradientSvg from '../../../assets/icons/list/arrowright_gradient.svg';
import CopySvg from '../../../assets/icons/list/copy.svg';
import RegisterSvg from '../../../assets/icons/list/register.svg';
import EarncashSvg from '../../../assets/icons/list/earncash.svg';
import GiftSvg from '../../../assets/icons/list/gift.svg';
import ReferralcodeSvg from '../../../assets/icons/list/referralcode.svg';
import BalanceSvg from '../../../assets/icons/list/balance.svg';
import Order_boxSvg from '../../../assets/icons/list/order_box.svg';
import NameSvg from '../../../assets/icons/list/name.svg';
import RewardSvg from '../../../assets/icons/list/reward.svg';
import Reward_iconSvg from '../../../assets/icons/list/reward_icon.svg';
import DropdownSvg from '../../../assets/icons/list/dropdown.svg';
import DropSvg from '../../../assets/icons/list/drop.svg';
import ArrowRightSvg from '../../../assets/icons/list/arrowRight.svg';
import Arrow_recSvg from '../../../assets/icons/list/arrow_rec.svg';
import CheckoutWalletSvg from '../../../assets/icons/list/checkout_wallet.svg';
import DownArrowSvg from '../../../assets/icons/list/down_arrow.svg';
import SuccessTickSvg from '../../../assets/icons/list/success_tick.svg';
import CurrentLocationSvg from '../../../assets/icons/list/current_location.svg';
import RupeeSvg from '../../../assets/icons/list/rupee.svg';
import OrderOngoingSvg from '../../../assets/icons/list/order_ongoing.svg';
import Return_uploadSvg from '../../../assets/icons/list/return_upload.svg';
import DownloadInvoiceSvg from '../../../assets/icons/list/download_invoice.svg';
import RightArrowRedSvg from '../../../assets/icons/list/right_arrow_red.svg';
import DeliveredSvg from '../../../assets/icons/list/delivered.svg';
import CancelOrderSvg from '../../../assets/icons/list/cancel_order.svg';
import CrossSvg from '../../../assets/icons/list/cross.svg';
import Bell_gradientSvg from '../../../assets/icons/list/bell_gradient.svg';
import Order_notifySvg from '../../../assets/icons/list/order_notify.svg';
import ReturnOrderSvg from '../../../assets/icons/list/return_order.svg';
import ViewCartSvg from '../../../assets/icons/list/view_cart.svg';
import RightArrowWhiteSvg from '../../../assets/icons/list/right_arrow_white.svg';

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
const Arrow_right: React.FC<SvgProps> = props => <Arrow_right {...props} />;
const Privacy: React.FC<SvgProps> = props => <PrivacySvg {...props} />;
const Terms: React.FC<SvgProps> = props => <TermsSvg {...props} />;
const Help: React.FC<SvgProps> = props => <HelpSvg {...props} />;
const Heart: React.FC<SvgProps> = props => <HeartSvg {...props} />;
const EmailIcon: React.FC<SvgProps> = props => <EmailIconSvg {...props} />;
const ShareIcon: React.FC<SvgProps> = props => <ShareSvg {...props} />;
const HeartCart: React.FC<SvgProps> = props => <HeartCartSvg {...props} />;
const Heart_focused: React.FC<SvgProps> = props => (
  <Heart_focusedSvg {...props} />
);
// const Phone: React.FC<SvgProps> = props => <PhoneSvg {...props} />;
const Email: React.FC<SvgProps> = props => <EmailSvg {...props} />;
const Refer: React.FC<SvgProps> = props => <ReferSvg {...props} />;
const Product: React.FC<SvgProps> = props => <ProductSvg {...props} />;
const Referfocused: React.FC<SvgProps> = props => (
  <ReferfocusedSvg {...props} />
);
const Search_new: React.FC<SvgProps> = props => <Search_newSvg {...props} />;
const Privacy_gradient: React.FC<SvgProps> = props => (
  <Privacy_gradientSvg {...props} />
);
const Privacy_red: React.FC<SvgProps> = props => <Privacy_redSvg {...props} />;
const Terms_condn: React.FC<SvgProps> = props => <Terms_condnSvg {...props} />;
const Contact: React.FC<SvgProps> = props => <ContactSvg {...props} />;
const Address: React.FC<SvgProps> = props => <AddressSvg {...props} />;
const Myorder: React.FC<SvgProps> = props => <MyorderSvg {...props} />;
const Mylist: React.FC<SvgProps> = props => <MylistSvg {...props} />;
const Acc_arrow: React.FC<SvgProps> = props => <Acc_arrowSvg {...props} />;
const Home_focused: React.FC<SvgProps> = props => (
  <Home_focusedSvg {...props} />
);
const Home_unfocused: React.FC<SvgProps> = props => (
  <Home_unfocusedSvg {...props} />
);
const Product_focused: React.FC<SvgProps> = props => (
  <Product_focusedSvg {...props} />
);
const Edit_square: React.FC<SvgProps> = props => <Edit_squareSvg {...props} />;
const Delete_white: React.FC<SvgProps> = props => (
  <Delete_whiteSvg {...props} />
);
const Verify_user: React.FC<SvgProps> = props => <Verify_userSvg {...props} />;
const Logout: React.FC<SvgProps> = props => <LogoutSvg {...props} />;
const DeliveryIcon: React.FC<SvgProps> = props => (
  <DeliveryIconSvg {...props} />
);
const Upload_file: React.FC<SvgProps> = props => <Upload_fileSvg {...props} />;
const Phone: React.FC<SvgProps> = props => <PhoneSvg {...props} />;
const User: React.FC<SvgProps> = props => <UserSvg {...props} />;
const ReferralCode: React.FC<SvgProps> = props => (
  <ReferralCodeSvg {...props} />
);
const Verified: React.FC<SvgProps> = props => <VerifiedSvg {...props} />;
const AllowLocation: React.FC<SvgProps> = props => (
  <AllowLocationSvg {...props} />
);
const Delivery_new: React.FC<SvgProps> = props => (
  <Delivery_newSvg {...props} />
);
const Swiggy: React.FC<SvgProps> = props => <SwiggySvg {...props} />;
const Arrow_down: React.FC<SvgProps> = props => <Arrow_downSvg {...props} />;
const Bell_white: React.FC<SvgProps> = props => <Bell_whiteSvg {...props} />;
const Wallet: React.FC<SvgProps> = props => <WalletSvg {...props} />;
const Upload_arrow: React.FC<SvgProps> = props => (
  <Upload_arrowSvg {...props} />
);
const Edit_squareRed: React.FC<SvgProps> = props => (
  <Edit_squareRedSvg {...props} />
);
const Uploadcamera: React.FC<SvgProps> = props => (
  <UploadcameraSvg {...props} />
);
const Upload_picture: React.FC<SvgProps> = props => (
  <Upload_pictureSvg {...props} />
);
const Vector_upload: React.FC<SvgProps> = props => (
  <Vector_uploadSvg {...props} />
);
const Coin: React.FC<SvgProps> = props => <CoinSvg {...props} />;
const Arrowright_gradient: React.FC<SvgProps> = props => (
  <Arrowright_gradientSvg {...props} />
);
const Copy: React.FC<SvgProps> = props => <CopySvg {...props} />;
const Register: React.FC<SvgProps> = props => <RegisterSvg {...props} />;
const Earncash: React.FC<SvgProps> = props => <EarncashSvg {...props} />;
const Gift: React.FC<SvgProps> = props => <GiftSvg {...props} />;
const Referralcode: React.FC<SvgProps> = props => (
  <ReferralcodeSvg {...props} />
);
const Balance: React.FC<SvgProps> = props => <BalanceSvg {...props} />;
const Order_box: React.FC<SvgProps> = props => <Order_boxSvg {...props} />;
const Name: React.FC<SvgProps> = props => <NameSvg {...props} />;
const Reward: React.FC<SvgProps> = props => <RewardSvg {...props} />;
const Reward_icon: React.FC<SvgProps> = props => <Reward_iconSvg {...props} />;
const Dropdown: React.FC<SvgProps> = props => <DropdownSvg {...props} />;
const Drop: React.FC<SvgProps> = props => <DropSvg {...props} />;
const ArrowRight: React.FC<SvgProps> = props => <ArrowRightSvg {...props} />;
const Arrow_rec: React.FC<SvgProps> = props => <Arrow_recSvg {...props} />;
const CheckoutWallet: React.FC<SvgProps> = props => (
  <CheckoutWalletSvg {...props} />
);
const DownArrow: React.FC<SvgProps> = props => <DownArrowSvg {...props} />;
const SuccessTick: React.FC<SvgProps> = props => <SuccessTickSvg {...props} />;
const CurrentLocation: React.FC<SvgProps> = props => (
  <CurrentLocationSvg {...props} />
);
const Rupee: React.FC<SvgProps> = props => <RupeeSvg {...props} />;
const OrderOngoing: React.FC<SvgProps> = props => (
  <OrderOngoingSvg {...props} />
);
const Return_upload: React.FC<SvgProps> = props => (
  <Return_uploadSvg {...props} />
);
const DownloadInvoice: React.FC<SvgProps> = props => (
  <DownloadInvoiceSvg {...props} />
);

const RightArrowRed: React.FC<SvgProps> = props => (
  <RightArrowRedSvg {...props} />
);
const Delivered: React.FC<SvgProps> = props => <DeliveredSvg {...props} />;
const CancelOrder: React.FC<SvgProps> = props => <CancelOrderSvg {...props} />;
const Cross: React.FC<SvgProps> = props => <CrossSvg {...props} />;
const Bell_gradient: React.FC<SvgProps> = props => (
  <Bell_gradientSvg {...props} />
);
const Order_notify: React.FC<SvgProps> = props => (
  <Order_notifySvg {...props} />
);
const ReturnOrder: React.FC<SvgProps> = props => <ReturnOrderSvg {...props} />;
const ViewCart: React.FC<SvgProps> = props => <ViewCartSvg {...props} />;
const RightArrowWhite: React.FC<SvgProps> = props => (
  <RightArrowWhiteSvg {...props} />
);

const SVG_COMPONENTS: Record<IconTypes, React.FC<any>> = {
  arrow_left: ArrowLeft,
  arrow_right: Arrow_right,
  arrowRight: ArrowRight,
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
  privacy: Privacy,
  terms: Terms,
  help: Help,
  heart: Heart,
  emailicon: EmailIcon,
  share_icon: ShareIcon,
  heart_cart: HeartCart,
  heart_focused: Heart_focused,
  phone: Phone,
  email: Email,
  refer: Refer,
  product: Product,
  referfocused: Referfocused,
  search_new: Search_new,
  privacy_gradient: Privacy_gradient,
  privacy_red: Privacy_red,
  terms_condn: Terms_condn,
  contact: Contact,
  address: Address,
  myorder: Myorder,
  mylist: Mylist,
  acc_arrow: Acc_arrow,
  home_focused: Home_focused,
  home_unfocused: Home_unfocused,
  product_focused: Product_focused,
  edit_square: Edit_square,
  delete_white: Delete_white,
  verify_user: Verify_user,
  logout: Logout,
  delivery_icon: DeliveryIcon,
  upload_file: Upload_file,
  // phone: Phone,
  user: User,
  referral_code: ReferralCode,
  verified: Verified,
  allow_location: AllowLocation,
  delivery_new: Delivery_new,
  swiggy: Swiggy,
  arrow_down: Arrow_down,
  bell_white: Bell_white,
  wallet: Wallet,
  upload_arrow: Upload_arrow,
  edit_squareRed: Edit_squareRed,
  uploadcamera: Uploadcamera,
  upload_picture: Upload_picture,
  vector_upload: Vector_upload,
  coin: Coin,
  arrowright_gradient: Arrowright_gradient,
  copy: Copy,
  register: Register,
  earncash: Earncash,
  gift: Gift,
  referralcode: Referralcode,
  balance: Balance,
  order_box: Order_box,
  name: Name,
  reward: Reward,
  reward_icon: Reward_icon,
  dropdown: Dropdown,
  drop: Drop,
  arrow_rec: Arrow_rec,
  checkout_wallet: CheckoutWallet,
  down_arrow: DownArrow,
  success_tick: SuccessTick,
  current_location: CurrentLocation,
  rupee: Rupee,
  order_ongoing: OrderOngoing,
  return_upload: Return_upload,
  download_invoice: DownloadInvoice,
  right_arrow_red: RightArrowRed,
  delivered: Delivered,
  cancel_order: CancelOrder,
  cross: Cross,
  bell_gradient: Bell_gradient,
  order_notify: Order_notify,
  return_order: ReturnOrder,
  view_cart: ViewCart,
  right_arrow_white: RightArrowWhite,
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
