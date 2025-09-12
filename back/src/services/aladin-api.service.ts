import { URLSearchParams } from 'url';
import {
    AladinSearchRequest,
    AladinListRequest,
    AladinLookupRequest,
    AladinApiResponse,
    AladinSearchTarget,
    AladinQueryType,
    AladinOutputType,
    AladinCoverSize,
    AladinItemIdType,
    AladinSuccessResponse,
    AladinErrorResponse,
    AladinBookItem
} from '../types/book.type';

function isAladinErrorResponse<T>(data: AladinApiResponse<T>): data is AladinErrorResponse {
    return (data as AladinErrorResponse).errorCode !== undefined;
}

export class AladinApiService {
    private readonly ALADIN_API_KEY: string;
    private readonly BASE_URL = 'http://www.aladin.co.kr/ttb/api';

    constructor() {
        if (!process.env.ALADIN_API_KEY) {
            throw new Error('ALADIN_API_KEY 환경 변수를 설정해야 합니다.');
        }
        this.ALADIN_API_KEY = process.env.ALADIN_API_KEY;
    }

    async searchBooks(params: AladinSearchRequest): Promise<AladinSuccessResponse<AladinBookItem>> {
        try {
            const url = `${this.BASE_URL}/ItemSearch.aspx`;

            const queryParams = {
                ttbkey: this.ALADIN_API_KEY,
                Query: params.Query,
                QueryType: params.QueryType || AladinQueryType.KEYWORD,
                SearchTarget: params.SearchTarget || AladinSearchTarget.BOOK,
                Start: params.Start || 1,
                MaxResults: params.MaxResults || 10,
                Sort: params.Sort,
                Cover: params.Cover || AladinCoverSize.BIG,
                CategoryId: params.CategoryId || 0,
                Output: params.Output || AladinOutputType.JS,
                Version: params.Version || '20131101',
                outofStockfilter: params.outofStockfilter || 0,
                RecentPublishFilter: params.RecentPublishFilter || 0
            };

            const cleanParams = Object.fromEntries(
                Object.entries(queryParams).filter(([_, value]) => value !== undefined)
            );

            const queryString = new URLSearchParams(cleanParams as Record<string, string>);
            const response = await fetch(`${url}?${queryString}`);

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
            }

            const data: AladinApiResponse<AladinBookItem> = await response.json();

            if (isAladinErrorResponse(data)) {
                throw new Error(`알라딘 API 오류: ${data.errorMessage} (코드: ${data.errorCode})`);
            }

            return data;
        } catch (error) {
            throw new Error('Aladin');
        }
    }

    async getBookList(params: AladinListRequest): Promise<AladinSuccessResponse<AladinBookItem>> {
        try {
            const url = `${this.BASE_URL}/ItemList.aspx`;

            const queryParams = {
                ttbkey: this.ALADIN_API_KEY,
                QueryType: params.QueryType,
                SearchTarget: params.SearchTarget || AladinSearchTarget.BOOK,
                Start: params.Start || 1,
                MaxResults: params.MaxResults || 10,
                Cover: params.Cover || AladinCoverSize.BIG,
                CategoryId: params.CategoryId || 0,
                Output: params.Output || AladinOutputType.JS,
                Version: params.Version || '20131101',
                Year: params.Year,
                Month: params.Month,
                Week: params.Week
            };

            const cleanParams = Object.fromEntries(
                Object.entries(queryParams).filter(([_, value]) => value !== undefined)
            );

            const queryString = new URLSearchParams(cleanParams as Record<string, string>);
            const response = await fetch(`${url}?${queryString}`);

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
            }

            const data: AladinApiResponse<AladinBookItem> = await response.json();

            if (isAladinErrorResponse(data)) {
                throw new Error(`알라딘 API 오류: ${data.errorMessage} (코드: ${data.errorCode})`);
            }

            return data;
        } catch (error) {
            throw new Error('Aladin');
        }
    }

    async getBookDetail(params: AladinLookupRequest): Promise<AladinSuccessResponse<AladinBookItem>> {
        try {
            const url = `${this.BASE_URL}/ItemLookUp.aspx`;

            const queryParams = {
                ttbkey: this.ALADIN_API_KEY,
                ItemId: params.ItemId,
                ItemIdType: params.ItemIdType || AladinItemIdType.ITEM_ID,
                Cover: params.Cover || AladinCoverSize.BIG,
                Output: params.Output || AladinOutputType.JS,
                Version: params.Version || '20131101',
                OptResult: params.OptResult?.join(',')
            };

            const cleanParams = Object.fromEntries(
                Object.entries(queryParams).filter(([_, value]) => value !== undefined)
            );

            const queryString = new URLSearchParams(cleanParams as Record<string, string>);
            const finalUrl = `${url}?${queryString}`;
            const response = await fetch(finalUrl);

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
            }

            const data: AladinApiResponse<AladinBookItem> = await response.json();

            if (isAladinErrorResponse(data)) {
                throw new Error(`알라딘 API 오류: ${data.errorMessage} (코드: ${data.errorCode})`);
            }

            return data;
        } catch (error) {
            throw new Error('Aladin');
        }
    }
}

export const aladinApiService = new AladinApiService();
