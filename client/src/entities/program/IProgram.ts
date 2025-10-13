export interface ProgramField {
  value: string;
  title: string;
}

export interface IProgram {
  id: string;
  code: string;
  title: string;
  fields: ProgramField[];
  form: string;
  level: string;
  city: string;
  href: string;
}

export interface ProgramResponse {
  data: IProgram[];
  totalCount: number;
  page: number;
  totalPages: number;
}

export interface ProgramRequest {
  query: string;
  filters: {
    level: string[];
    form: string[];
    city: string[];
  };
  page: number;
}
