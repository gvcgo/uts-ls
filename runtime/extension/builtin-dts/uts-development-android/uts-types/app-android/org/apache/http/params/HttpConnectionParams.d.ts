import HttpParams from '../../../../org/apache/http/params/HttpParams';
import Class from '../../../../java/lang/Class';
import CoreConnectionPNames from '../../../../org/apache/http/params/CoreConnectionPNames';
export default class HttpConnectionParams implements CoreConnectionPNames {
    public static class: Class<HttpConnectionParams>;
    public static getSoTimeout(param0: HttpParams): number;
    public static setTcpNoDelay(param0: HttpParams, param1: boolean): void;
    public static setSocketBufferSize(param0: HttpParams, param1: number): void;
    public static isStaleCheckingEnabled(param0: HttpParams): boolean;
    public static getTcpNoDelay(param0: HttpParams): boolean;
    public static setConnectionTimeout(param0: HttpParams, param1: number): void;
    public static getConnectionTimeout(param0: HttpParams): number;
    public static setLinger(param0: HttpParams, param1: number): void;
    public static setSoTimeout(param0: HttpParams, param1: number): void;
    public static getLinger(param0: HttpParams): number;
    public static setStaleCheckingEnabled(param0: HttpParams, param1: boolean): void;
    public static getSocketBufferSize(param0: HttpParams): number;
}
