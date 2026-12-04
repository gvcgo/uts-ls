import { TimeUnit } from '../../../../java/util/concurrent/TimeUnit';
import Call from '../../../../dc/squareup/okhttp3/Call';
import Request from '../../../../dc/squareup/okhttp3/Request';
import Response from '../../../../dc/squareup/okhttp3/Response';
import Class from '../../../../java/lang/Class';
import Connection from '../../../../dc/squareup/okhttp3/Connection';
export default interface Chain {
    request(): Request;
    call(): Call;
    proceed(param0: Request): Response;
    withWriteTimeout(param0: number, param1: TimeUnit): Chain;
    connectTimeoutMillis(): number;
    writeTimeoutMillis(): number;
    readTimeoutMillis(): number;
    withConnectTimeout(param0: number, param1: TimeUnit): Chain;
    withReadTimeout(param0: number, param1: TimeUnit): Chain;
    connection(): Connection;
}
