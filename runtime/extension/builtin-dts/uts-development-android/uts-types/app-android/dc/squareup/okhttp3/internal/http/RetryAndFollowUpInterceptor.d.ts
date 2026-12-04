import StreamAllocation from '../../../../../dc/squareup/okhttp3/internal/connection/StreamAllocation';
import HttpUrl from '../../../../../dc/squareup/okhttp3/HttpUrl';
import Address from '../../../../../dc/squareup/okhttp3/Address';
import Response from '../../../../../dc/squareup/okhttp3/Response';
import IOException from '../../../../../java/io/IOException';
import OkHttpClient from '../../../../../dc/squareup/okhttp3/OkHttpClient';
import Chain from '../../../../../dc/squareup/okhttp3/Interceptor/Chain';
import Route from '../../../../../dc/squareup/okhttp3/Route';
import Request from '../../../../../dc/squareup/okhttp3/Request';
import Interceptor from '../../../../../dc/squareup/okhttp3/Interceptor';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class RetryAndFollowUpInterceptor implements Interceptor {
    public static class: Class<RetryAndFollowUpInterceptor>;
    public constructor(param0: OkHttpClient, param1: boolean);
    public setCallStackTrace(param0: Object): void;
    public isCanceled(): boolean;
    public streamAllocation(): StreamAllocation;
    public cancel(): void;
    public intercept(param0: Chain): Response;
}
