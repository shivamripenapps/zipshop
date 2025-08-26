import { store as Stores } from '../../redux';
// import {LangList} from '../../common/constants';
import { Platform } from 'react-native';

export const UtilsFunc = {
  getCurrentQuarterDate: () => {
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;

    if (currentMonth >= 1 && currentMonth <= 3) {
      return { quarter: 'Q1', year: `${currentYear}` };
    }
    if (currentMonth >= 4 && currentMonth <= 6) {
      return { quarter: 'Q2', year: `${currentYear}` };
    }
    if (currentMonth >= 7 && currentMonth <= 9) {
      return { quarter: 'Q3', year: `${currentYear}` };
    }
    if (currentMonth >= 10 && currentMonth <= 12) {
      return { quarter: 'Q4', year: `${currentYear}` };
    }
  },

  isIos: () => {
    return Platform.OS == 'ios' ? true : false;
  },

  getDashboardPayload: (role: string, userId: string) => {
    const { userData } = Stores.getState()?.auth;
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;

    let quarter = 'Q4';

    if (currentMonth >= 1 && currentMonth <= 3) {
      quarter = 'Q1';
    }
    if (currentMonth >= 4 && currentMonth <= 6) {
      quarter = 'Q2';
    }
    if (currentMonth >= 7 && currentMonth <= 9) {
      quarter = 'Q3';
    }
    if (currentMonth >= 10 && currentMonth <= 12) {
      quarter = 'Q4';
    }

    if (userData?.role?.toUpperCase() === 'ANM') {
      if (role?.toUpperCase() === 'ANM') {
        return {
          related_to: userId,
          custom_self_role: role,
          answer: {
            ans_anm_id: userId,
            ans_for_quarter: quarter,
            ans_quarter_year: `${currentYear}`,
            ans_is_submitted: true,
            ans_anm_reviewed: false,
          },
          currentPage: 1,
          pageSize: 100,
          sortBy: 'first_name',
          sortOrder: 'ASC',
        };
      }
    }
    if (userData?.role?.toUpperCase() === 'PHM') {
      if (role?.toUpperCase() === 'PHM') {
        return {
          related_to: userId,
          custom_self_role: role,
          answer: {
            ans_phm_id: userId,
            ans_for_quarter: quarter,
            ans_quarter_year: `${currentYear}`,
            ans_is_submitted: true,
            ans_anm_reviewed: true,
            ans_phm_reviewed: false,
          },
          currentPage: 1,
          pageSize: 100,
          sortBy: 'first_name',
          sortOrder: 'ASC',
        };
      }
      if (role?.toUpperCase() === 'ANM') {
        return {
          related_to: userId,
          custom_self_role: role,
          answer: {
            ans_anm_id: userId,
            ans_for_quarter: quarter,
            ans_quarter_year: `${currentYear}`,
            ans_is_submitted: true,
            ans_anm_reviewed: true,
            ans_phm_reviewed: false,
          },
          currentPage: 1,
          pageSize: 100,
          sortBy: 'first_name',
          sortOrder: 'ASC',
        };
      }
    }
    if (userData?.role?.toUpperCase() === 'UPHC') {
      if (role?.toUpperCase() === 'UPHC') {
        return {
          related_to: userId,
          custom_self_role: role,
          answer: {
            ans_uphc_id: userId,
            ans_for_quarter: quarter,
            ans_quarter_year: `${currentYear}`,
            ans_is_submitted: true,
            ans_anm_reviewed: true,
            ans_phm_reviewed: true,
            ans_uphc_reviewed: false,
          },
          currentPage: 1,
          pageSize: 100,
          sortBy: 'first_name',
          sortOrder: 'ASC',
        };
      }
      if (role?.toUpperCase() === 'PHM') {
        return {
          related_to: userId,
          custom_self_role: role,
          answer: {
            ans_phm_id: userId,
            ans_for_quarter: quarter,
            ans_quarter_year: `${currentYear}`,
            ans_is_submitted: true,
            ans_anm_reviewed: true,
            ans_phm_reviewed: true,
            ans_uphc_reviewed: false,
          },
          currentPage: 1,
          pageSize: 100,
          sortBy: 'first_name',
          sortOrder: 'ASC',
        };
      }
      if (role?.toUpperCase() === 'ANM') {
        return {
          related_to: userId,
          custom_self_role: role,
          answer: {
            ans_anm_id: userId,
            ans_for_quarter: quarter,
            ans_quarter_year: `${currentYear}`,
            ans_is_submitted: true,
            ans_anm_reviewed: true,
            ans_phm_reviewed: true,
            ans_uphc_reviewed: false,
          },
          currentPage: 1,
          pageSize: 100,
          sortBy: 'first_name',
          sortOrder: 'ASC',
        };
      }
    }
  },

  filterDashboardData: (data: any[], filterStatus: string) => {
    if (data?.length > 0) {
      if (filterStatus === 'Pending') {
        return data.filter(
          (item: any) =>
            Number(item?.countOfAssignedQ) > 0 &&
            Number(item?.countOfAssignedQNotReviewed) > 0,
        );
      }
      if (filterStatus === 'Approved') {
        return data.filter(
          (item: any) =>
            Number(item?.countOfAssignedQ) > 0 &&
            Number(item?.countOfAssignedQNotReviewed) <= 0,
        );
      }
      if (filterStatus === '') {
        return [...data];
      }
    } else {
      return [];
    }
  },

  searchDashboardData: (data: any[], search: string) => {
    if (search?.length > 0) {
      return data.filter(
        (item: any) =>
          item?.first_name?.toLowerCase().includes(search?.toLowerCase()) ||
          item?.last_name?.toLowerCase().includes(search?.toLowerCase()),
      );
    } else {
      return [...data];
    }
  },

  getUpdateArr: (data1: string[], data2: string[]) => {
    for (let i = 0; i < data2.length; i++) {
      data1[i] = data2[i];
    }
    return data1;
  },

  // getCovertedString: (str: string) => {
  //   const { selectedLang } = Stores.getState()?.lang;

  //   if (LangList?.hasOwnProperty(str)) {
  //     if (selectedLang === 'en') {
  //       return LangList[str][0];
  //     } else {
  //       return LangList[str][1];
  //     }
  //   } else {
  //     return str;
  //   }
  // },

  getLoginType: (input: string) => {
    if (isNaN(Number(input))) {
      return 'email';
    } else if (input?.length === 10) {
      return 'phone';
    }
  },

  isDataFilled: (input: string[]) => {
    return input?.join('').length === 6;
  },
};
