import type { IFilter } from "@entities/filter/IFilter";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const filterApi = createApi({
  reducerPath: "filterApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://vbdev.space/frontend-trial/api",
  }),
  endpoints: (builder) => ({
    getFilter: builder.query<IFilter[], void>({
      query: () => "/programs/filters",
    }),
  }),
});

export const { useGetFilterQuery } = filterApi;
