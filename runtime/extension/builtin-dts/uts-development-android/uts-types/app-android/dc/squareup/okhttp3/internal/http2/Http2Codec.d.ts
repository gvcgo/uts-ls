import StreamAllocation from '../../../../../dc/squareup/okhttp3/internal/connection/StreamAllocation';
import Builder from '../../../../../dc/squareup/okhttp3/Response/Builder';
import Sink from '../../../../../dc/squareup/okio/Sink';
import Response from '../../../../../dc/squareup/okhttp3/Response';
import Http2Connection from '../../../../../dc/squareup/okhttp3/internal/http2/Http2Connection';
import Http2Stream from '../../../../../dc/squareup/okhttp3/internal/http2/Http2Stream';
import OkHttpClient from '../../../../../dc/squareup/okhttp3/OkHttpClient';
import HttpCodec from '../../../../../dc/squareup/okhttp3/internal/http/HttpCodec';
import Chain from '../../../../../dc/squareup/okhttp3/Interceptor/Chain';
import List from '../../../../../java/util/List';
import Headers from '../../../../../dc/squareup/okhttp3/Headers';
import Request from '../../../../../dc/squareup/okhttp3/Request';
import Class from '../../../../../java/lang/Class';
import { Protocol } from '../../../../../dc/squareup/okhttp3/Protocol';
import ResponseBody from '../../../../../dc/squareup/okhttp3/ResponseBody';
export default class Http2Codec implements HttpCodec {
    public static class: Class<Http2Codec>;
    public streamAllocation: StreamAllocation;
    public constructor(param0: OkHttpClient, param1: Chain, param2: StreamAllocation, param3: Http2Connection);
    public finishRequest(): void;
    public readResponseHeaders(param0: boolean): Builder;
    public cancel(): void;
    public flushRequest(): void;
    public writeRequestHeaders(param0: Request): void;
    public openResponseBody(param0: Response): ResponseBody;
    public createRequestBody(param0: Request, param1: number): Sink;
    public static readHttp2HeadersList(param0: Headers, param1: Protocol): Builder;
    public static http2HeadersList(param0: Request): List<any>;
}
