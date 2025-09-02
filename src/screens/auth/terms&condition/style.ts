import { responsiveHeight, responsiveWidth } from '@utils';

export const useTermsAndConditionStyles = () => {
  return {
    main: {
      paddingHorizontal: responsiveWidth(5),
    },
    heading: {
      fonweight: 'bold',
      alignSelf: 'flex-start',
      marginTop: responsiveHeight(2),
    },
    text: {
      marginTop: responsiveHeight(2),
    },
  };
};
