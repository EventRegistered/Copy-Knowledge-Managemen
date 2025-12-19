export interface Note {
  id: string;
  title: string;
  body: string;
  createdAt: string;
}

export interface Paginated<T> {
  data: T[];
  total: number;
}


export interface CreateNoteDto {
  title: string;
  body: string;
}

export interface UpdateNoteDto {
  title?: string;
  body?: string;
}
