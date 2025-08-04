// All Auth type calls will go here

import {API} from '../endpoints/Endpoints';
import {NetworkManager, NetworkResponse} from '../../middleware/Network_Manager';

const node = API.COMMON;

export const CommonServices = {
  fetchUserList: async (payload: any): Promise<NetworkResponse> => {
    return await NetworkManager({
        api: node.FETCH_USER_LIST,
        apiParams: {},
        apiBody: payload,
    });
  },
};
