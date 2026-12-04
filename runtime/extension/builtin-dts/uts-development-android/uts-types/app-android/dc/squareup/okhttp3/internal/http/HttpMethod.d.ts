import Class from '../../../../../java/lang/Class';
export default class HttpMethod {
    public static class: Class<HttpMethod>;
    public static requiresRequestBody(param0: string): boolean;
    public static invalidatesCache(param0: string): boolean;
    public static redirectsToGet(param0: string): boolean;
    public static redirectsWithBody(param0: string): boolean;
    public static permitsRequestBody(param0: string): boolean;
}
