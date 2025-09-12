import { URLSearchParams } from 'url';

// ===== 알라딘 API 요청 타입들 =====

// 1. 상품 검색 API 요청
export interface AladinSearchRequest {
  Query: string;
  QueryType?: AladinQueryType;
  SearchTarget?: AladinSearchTarget;
  Start?: number;
  MaxResults?: number;
  Sort?: AladinSortType;
  Cover?: AladinCoverSize;
  CategoryId?: number;
  Output?: AladinOutputType;
  Version?: string;
  outofStockfilter?: number;
  RecentPublishFilter?: number;
}

// 2. 상품 리스트 API 요청
export interface AladinListRequest {
  QueryType: AladinListType;
  SearchTarget?: AladinSearchTarget;
  Start?: number;
  MaxResults?: number;
  Cover?: AladinCoverSize;
  CategoryId?: number;
  Output?: AladinOutputType;
  Version?: string;
  Year?: number;
  Month?: number;
  Week?: number;
}

// 3. 상품 조회 API 요청
export interface AladinLookupRequest {
  ItemId: string;
  ItemIdType?: AladinItemIdType;
  Cover?: AladinCoverSize;
  Output?: AladinOutputType;
  Version?: string;
  OptResult?: string[];
}

// ===== 알라딘 API 응답 타입들 =====

// 성공 시 응답 타입
export interface AladinSuccessResponse<T = AladinBookItem> {
  version: string;
  title: string;
  link: string;
  pubDate: string;
  totalResults: number;
  startIndex: number;
  itemsPerPage: number;
  query?: string;
  searchCategoryId?: number;
  searchCategoryName?: string;
  item: T[];
}

// 실패 시 응답 타입 (API 키 오류 등)
export interface AladinErrorResponse {
  errorCode: string;
  errorMessage: string;
}

// 최종적으로 API 응답은 성공 또는 실패 타입 중 하나
export type AladinApiResponse<T = AladinBookItem> = AladinSuccessResponse<T> | AladinErrorResponse;

// 알라딘 책 정보 (API 응답)
export interface AladinBookItem {
  title: string;
  link: string;
  author: string;
  pubDate: string;
  description: string;
  isbn: string;
  isbn13: string;
  itemId: number;
  cover: string;
  publisher: string;
  adult: boolean;
  bestDuration?: string;
  bestRank?: number;
  categoryName: string;
  seriesInfo?: {
    seriesId: number;
    seriesLink: string;
    seriesName: string;
  };
  subInfo?: {
    subTitle?: string;
    originalTitle?: string;
    itemPage?: number;
    fullDescription?: string;
    fullDescription2?: string;
    toc?: string;
    story?: string;
  };
}

// ===== 내부 DB 저장용 타입들 =====
export enum AladinQueryType {
  KEYWORD = 'Keyword',
  TITLE = 'Title',
  AUTHOR = 'Author',
  PUBLISHER = 'Publisher'
}

export enum AladinSearchTarget {
  BOOK = 'Book',
  FOREIGN = 'Foreign',
  EBOOK = 'eBook',
  ALL = 'All'
}

export enum AladinSortType {
  ACCURACY = 'Accuracy',
  PUBLISH_TIME = 'PublishTime',
  TITLE = 'Title',
  SALES_POINT = 'SalesPoint',
  CUSTOMER_RATING = 'CustomerRating',
  MY_REVIEW_COUNT = 'MyReviewCount'
}

export enum AladinListType {
  NEW_ALL = 'ItemNewAll',
  NEW_SPECIAL = 'ItemNewSpecial',
  EDITOR_CHOICE = 'ItemEditorChoice',
  BESTSELLER = 'Bestseller',
  BLOG_BEST = 'BlogBest'
}

export enum AladinCoverSize {
  BIG = 'Big',
  MID_BIG = 'MidBig',
  MID = 'Mid',
  SMALL = 'Small',
  MINI = 'Mini',
  NONE = 'None'
}

export enum AladinOutputType {
  XML = 'XML',
  JS = 'JS'
}

export enum AladinItemIdType {
  ISBN = 'ISBN',
  ISBN13 = 'ISBN13',
  ITEM_ID = 'ItemId'
}


export interface BookEntity {
  isbn13: string;
  title: string;
  author: string;
  publisher: string;
  pubDate: string | null;
  description: string | null;
  cover: string | null;
  category: string | null;
  pageCount: number | null;
  createdAt: Date;
}

export interface MyLibraryEntity {
  libraryId: number;
  userId: number;
  bookIsbn13: string;
  myRating: number | null;
  status: ReadingStatus;
  addedAt: Date;
  updatedAt: Date;
}

export interface WishListEntity {
  wishListId: number;
  userId: number;
  bookIsbn13: string;
  addedAt: Date;
}

export enum ReadingStatus {
  WANT_TO_READ = 'WANT_TO_READ',
  READING = 'READING',
  COMPLETED = 'COMPLETED'
}

// ===== 클라이언트 응답용 타입들 =====
export interface BookSearchResponse {
  totalResults: number;
  currentPage: number;
  itemsPerPage: number;
  books: BookSummary[];
}

export interface BookSummary {
  isbn13: string;
  title: string;
  author: string;
  publisher: string;
  pubDate: string | null;
  cover: string | null;
  category: string | null;
  description: string | null;
}

export interface BookDetail extends BookSummary {
  pageCount: number | null;
  toc: string | null;
  fullDescription: string | null;
  bestRank: number | null;
  seriesInfo: {
    seriesId: number;
    seriesName: string;
  } | null;
}

// ===== Service/Repository 메서드용 타입들 =====
export interface BookSearchParams {
  query: string;
  queryType?: 'title' | 'author' | 'publisher' | 'keyword';
  category?: string;
  page?: number;
  limit?: number;
  sort?: 'accuracy' | 'publishTime' | 'title' | 'salesPoint';
}

export interface BookListParams {
  type: 'newAll' | 'newSpecial' | 'bestseller' | 'editorChoice';
  category?: string;
  page?: number;
  limit?: number;
  period?: {
    year?: number;
    month?: number;
    week?: number;
  };
}

export interface BookCreateData {
  isbn13: string;
  title: string;
  author: string;
  publisher: string;
  pubDate?: string | null;
  description?: string | null;
  cover?: string | null;
  category?: string | null;
  pageCount?: number | null;
  toc?: string | null;
  story?: string | null;
}

export interface MyLibraryCreateRequest {
  bookIsbn13: string;
  status: ReadingStatus;
  myRating?: number;
}

export interface MyLibraryUpdateRequest {
  status?: ReadingStatus;
  myRating?: number;
}

export interface WishListCreateRequest {
  bookIsbn13: string;
}
