/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';

import {
  BlockResponseTypes,
  BlockTypes,
  DeleteUserType,
  CmsModelTypes,
  cmsRequestTypes,
  responseType,
  DeleteCmsTypes,
  createCmsTypes,
  ResponseTypes,
} from 'src/types';

import { callApi } from '../../base';

export const getRecentPurchase = async (page: number, searchTerm?: string) => {
  try {
    const response = await callApi('/dashboard/recent-purchase', 'GET', {}, { page, searchTerm });

    return {
      data: response?.data,
      pagination: response?.pagination,
    };
  } catch (error) {
    return null;
  }
};

export const getAllUsers = async (page: number, condition: boolean, searchTerm?: string) => {
  try {
    const response = await callApi(
      '/dashboard/all-users',
      'GET',
      {},
      { isActive: condition, page, limit: 10, searchTerm }
    );
    return {
      data: response?.data,
      pagination: response?.pagination,
    };
  } catch (error) {
    return null;
  }
};

export const getUserById = async (userId: string) => {
  try {
    const response = await callApi('/dashboard/user-details', 'GET', {}, { userId });
    return {
      data: response?.data,
    };
  } catch (error) {
    window.location.href = '/';
    return null;
  }
};

export const getDashboardStats = async () => {
  const response = await callApi('/dashboard/stats', 'GET');
  return response?.data;
};

export const getDashboardAllReport = async (page: number, searchTerm?: string) => {
  const response = await callApi(
    '/dashboard/all-reports',
    'GET',
    {},
    { page, limit: 10, searchTerm }
  );

  return response.data;
};

export const AddRemoveBlockUser = async (vars: BlockTypes): Promise<BlockResponseTypes> => {
  const response = await callApi(
    `/dashboard/add-remove`,
    'POST',
    { userIds: vars?.userIds, action: vars.action },
    {}
  );
  return response;
};

export const deleteUser = async (vars: DeleteUserType): Promise<BlockResponseTypes> => {
  const response = await callApi(`/dashboard/delete-user`, 'DELETE', { userId: vars?.userId }, {});

  return response;
};

export const getCmsAll = async (vars: CmsModelTypes) => {
  const response = await callApi('/dashboard/cms/all', 'GET', {}, { ...vars });
  return {
    data: response?.data,
    pagination: response?.pagination,
  };
};

export const postCmsCreate = async (request: cmsRequestTypes): Promise<responseType> => {
  const response = await callApi('/dashboard/cms/create', 'POST', request);
  return response;
};

export const editCmsModel = async (request: cmsRequestTypes): Promise<responseType> => {
  const response = await callApi('/dashboard/cms/update', 'PUT', request);
  return response;
};

export const deleteCmsModel = async (vars: DeleteCmsTypes) => {
  const response = await callApi('/dashboard/cms/delete', 'Delete', {
    modelName: vars?.modelName,
    _id: vars?._id,
  });
  return response;
};

export const AddCmsModel = async (vars: createCmsTypes) => {
  const response = await callApi('/dashboard/cms/create', 'POST', {
    modelName: vars?.modelName,
    id: vars?.label,
  });
  return response;
};

export const viewReports = async (vars: string): Promise<ResponseTypes> => {
  const response = await callApi(`/dashboard/read-reports`, 'POST', { userId: vars }, {});
  return response;
};
