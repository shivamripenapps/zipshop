/* eslint-disable dot-notation */
// Higher Order Middleware to make all network calls

import { checkInternetConnection } from 'react-native-offline';
import { HTTP_METHODS } from '../middleware/HTTP_Methods';
// import {Response} from './ResponseParser';
// import {refreshToken} from './TokenRefresher';
import {
  store as Stores,
  showToast,
  logoutReducer,
  showErrorScreen,
  hideErrorScreen,
} from '@redux';
// import {DateHelper} from '@helpers';
import { Constant } from '../../common/constants';
import axios from 'axios';
// import { CrashLogs } from '@helpers';
import { useTryCatch } from '@hooks';

type Props = {
  api?: any;
  apiParams?: any;
  apiBody?: any;
};

export interface NetworkResponse {
  success: boolean;
  data: any;
  error: string;
  code: number;
  message: string;
}

export const NetworkManager = async ({
  api,
  apiParams,
  apiBody,
}: Props): Promise<NetworkResponse> => {
  const { isAuthenticated, accessToken } = Stores.getState()?.auth;
  const { selectedLang } = Stores.getState()?.lang;
  const { networkConfig } = Stores.getState()?.errorScreen;
  const dispatch = Stores.dispatch;
  //const {errorState} = Stores.getState().error;

  let error = '';
  let message = '';
  let data: any = null;
  let response: any = null;
  let success = false;
  let code = 500;
  let tempRecentConfig: any = null;

  const isConnected = await checkInternetConnection();

  if (networkConfig) {
    tempRecentConfig = networkConfig;
  }

  if (!networkConfig) {
    let baseUrl = Constant.PROD_BASE_URL;
    let endpoint = api.endpoint;
    let method = api.method;
    let params = apiParams;
    let body = apiBody;
    let headers: {
      'Content-Type': string;
      Authorization?: string;
      'Accept-Language'?: string;
    } = {
      'Content-Type': 'application/json',
    };

    const requestParams = () => {
      // Prepare url parameters based on type
      let param: string = '';
      if (Array.isArray(params)) {
        // all params in form of url/id1/id2/id3
        for (let key of params) {
          param += `/${key}`;
        }
        return param;
      }
      if (params instanceof Object) {
        // all params in form of {param: param1}
        for (let key in params) {
          const sectionParam = `${key}=${params[key]}`;
          const symbol = param?.length > 0 ? '&' : '?';
          param += `${symbol}${sectionParam}`;
        }
        return param;
      }
      //console.log('Param:', param);
      return param;
    };

    //try {
    const requestedParams = requestParams();
    const url = `${baseUrl}${endpoint}${requestedParams}`;

    if (isAuthenticated) {
      headers['Authorization'] = `${accessToken}`;
    }

    headers['Accept-Language'] = selectedLang === 'en' ? 'en' : 'od';
    if (endpoint === '/uploads/') {
      // const formData = new FormData();
      headers['Content-Type'] =
        'multipart/form-data; boundary=--------------------------819830218476922196722007';
    }
    if (endpoint !== '/uploads/') {
      headers['Content-Type'] = 'application/json';
    }

    const config = {
      method,
      url,
      headers,
      data: method !== HTTP_METHODS.GET ? JSON.stringify(body) : {},
    };
    tempRecentConfig = config;
  }

  const { data: responseData, error: responseError } = await useTryCatch(
    axios(tempRecentConfig),
  );

  if (responseError) {
    success = false;
    code = (responseError as any)?.response?.status
      ? (responseError as any)?.response?.status
      : code;
    message = (responseError as any)?.response?.statusText;
    response = (responseError as any)?.response?.data;

    if (!isConnected) {
      dispatch(
        showErrorScreen({
          title: 'Oops!',
          message:
            'It seems your internet connection is off. Please check your connection and try again!',
          buttonLabel: 'Try again',
          networkConfig: tempRecentConfig,
        }),
      );
      return { success, data, error, code, message };
    }

    if (code === 401 && isAuthenticated) {
      dispatch(logoutReducer());
      dispatch(
        showToast({
          type: 'error',
          title: 'Oops!',
          message: `You've been logged out, please login again.`,
          duration: 3000,
        }),
      );
      //router.dismissAll();
      // return {
      //   success,
      //   data: response,
      //   error: `${responseError}`,
      //   code,
      //   message,
      // };
    }

    if (code < 200 || code > 201) {
      dispatch(
        showToast({
          type: 'error',
          title: 'Oops!',
          message: response?.msg,
          duration: 3000,
        }),
      );
      //return { success, data: response, error, code, message };
    }

    return {
      success,
      data: response,
      error: `${responseError}`,
      code,
      message,
    };
  }

  if (responseData) {
    code = responseData?.status;
    message = responseData.statusText;
    response = responseData?.data;
    error = responseData?.data?.error || '';

    if (responseData?.status === 200 || responseData?.status === 201) {
      data = response?.result;
      success = response?.success;
      message = response?.message;
      dispatch(hideErrorScreen());
      // return { success, data, error: '', code, message };
    }

    if (code === 401 && isAuthenticated) {
      dispatch(logoutReducer());
      dispatch(
        showToast({
          type: 'error',
          title: 'Oops!',
          message: `You've been logged out, please login again.`,
          duration: 3000,
        }),
      );
      //return { success, data, error, code, message };
    }

    return { success, data, error, code, message };
  }

  // Ensure a NetworkResponse is always returned
  return { success, data, error, code, message };
};
