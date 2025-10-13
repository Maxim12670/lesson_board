import type { ProgramRequest, ProgramResponse } from "@entities/program/IProgram";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const programApi = createApi({
  reducerPath: "programApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://vbdev.space/frontend-trial/api",
  }),
  endpoints: (builder) => ({
    getProgram: builder.mutation<ProgramResponse, ProgramRequest>({
      query: (args) => ({
        url: "/programs",
        method: "POST",
        body: args,
      }),
    }),
  }),
});

export const { useGetProgramMutation } = programApi;
