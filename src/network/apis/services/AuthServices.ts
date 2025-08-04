// All Auth type calls will go here

import {API} from '../endpoints/Endpoints';
import {NetworkManager, NetworkResponse} from '../../middleware/Network_Manager';

const node = API.AUTH;
const node2 = API.PROFILE;

export const AuthService = {
  loginByEmail: async (payload: any): Promise<NetworkResponse> => {
    return await NetworkManager({
        api: node.EMAIL_LOGIN,
        apiParams: {},
        apiBody: payload,
    });
  },
  logout: async (): Promise<NetworkResponse> => {
    return await NetworkManager({
      api: node.LOGOUT,
      apiParams: {},
      apiBody: {},
    });
  },
  fetchUserProfile: async (): Promise<NetworkResponse> => {
    return await NetworkManager({
        api: node2.FETCH_PROFILE,
        apiParams: {},
        apiBody: {},
    });
  },
  updateToken: async (payload: any): Promise<NetworkResponse> => {
    return await NetworkManager({
        api: node.REFRESH_TOKEN,
        apiParams: payload,
        apiBody: {},
    });
  },
};
