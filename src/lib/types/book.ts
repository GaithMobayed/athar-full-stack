export interface Book {
  id: string;
  title: string;
  description: string;
  author: string;
  category: string;
  coverFileName: string;
  pdfFileName: string;
  pdfSize: number;
  downloadCount: number;
  createdAt: string;
  coverUrl: string | null;
  pdfUrl: string;
}

export interface BookFields {
  title: string;
  description: string;
  author: string;
  category: string;
}

export interface BookWriteInput extends BookFields {
  pdfFile?: File;
  coverFile?: File;
}
