import type { ProgramsRequest, ProgramsResponse } from "@entities/program/IProgram";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const programApi = createApi({
  reducerPath: "programApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://vbdev.space/frontend-trial/api",
  }),
  endpoints: (builder) => ({
    getProgram: builder.mutation<ProgramsResponse, ProgramsRequest>({
      query: (args) => ({
        url: "/programs",
        method: "POST",
        body: args,
      }),
    }),
  }),
});

export const { useGetProgramMutation } = programApi;
