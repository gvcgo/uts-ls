import Map from '../../java/util/Map';
import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class WebResourceResponse {
    public static class: Class<WebResourceResponse>;
    public constructor(param0: string, param1: string, param2: InputStream);
    public constructor(param0: string, param1: string, param2: number, param3: string, param4: Map<any, any>, param5: InputStream);
    public getReasonPhrase(): string;
    public setStatusCodeAndReasonPhrase(param0: number, param1: string): void;
    public getEncoding(): string;
    public getStatusCode(): number;
    public setMimeType(param0: string): void;
    public getMimeType(): string;
    public getResponseHeaders(): Map<any, any>;
    public setEncoding(param0: string): void;
    public setResponseHeaders(param0: Map<any, any>): void;
    public getData(): InputStream;
    public setData(param0: InputStream): void;
}
