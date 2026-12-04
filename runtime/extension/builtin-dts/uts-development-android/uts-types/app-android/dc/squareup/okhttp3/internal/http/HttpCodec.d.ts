import Builder from '../../../../../dc/squareup/okhttp3/Response/Builder';
import Sink from '../../../../../dc/squareup/okio/Sink';
import Request from '../../../../../dc/squareup/okhttp3/Request';
import Response from '../../../../../dc/squareup/okhttp3/Response';
import Class from '../../../../../java/lang/Class';
import ResponseBody from '../../../../../dc/squareup/okhttp3/ResponseBody';
export default interface HttpCodec {
    static DISCARD_STREAM_TIMEOUT_MILLIS: number;
    openResponseBody(param0: Response): ResponseBody;
    flushRequest(): void;
    writeRequestHeaders(param0: Request): void;
    readResponseHeaders(param0: boolean): Builder;
    finishRequest(): void;
    cancel(): void;
    createRequestBody(param0: Request, param1: number): Sink;
}
