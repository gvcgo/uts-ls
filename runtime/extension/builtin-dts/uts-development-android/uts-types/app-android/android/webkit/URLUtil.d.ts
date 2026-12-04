import Class from '../../java/lang/Class';
export default class URLUtil {
    public static class: Class<URLUtil>;
    public constructor();
    public static guessUrl(param0: string): string;
    public static stripAnchor(param0: string): string;
    public static isValidUrl(param0: string): boolean;
    public static isHttpsUrl(param0: string): boolean;
    public static isNetworkUrl(param0: string): boolean;
    public static isAboutUrl(param0: string): boolean;
    public static isJavaScriptUrl(param0: string): boolean;
    public static composeSearchUrl(param0: string, param1: string, param2: string): string;
    public static guessFileName(param0: string, param1: string, param2: string): string;
    public static isAssetUrl(param0: string): boolean;
    public static isFileUrl(param0: string): boolean;
    public static isDataUrl(param0: string): boolean;
    public static isCookielessProxyUrl(param0: string): boolean;
    public static decode(param0: number[]): number[];
    public static isHttpUrl(param0: string): boolean;
    public static isContentUrl(param0: string): boolean;
}
