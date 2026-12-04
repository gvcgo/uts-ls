import Chain from '../../../../../dc/squareup/okhttp3/Interceptor/Chain';
import Interceptor from '../../../../../dc/squareup/okhttp3/Interceptor';
import Response from '../../../../../dc/squareup/okhttp3/Response';
import Class from '../../../../../java/lang/Class';
import OkHttpClient from '../../../../../dc/squareup/okhttp3/OkHttpClient';
export default class ConnectInterceptor implements Interceptor {
    public static class: Class<ConnectInterceptor>;
    public client: OkHttpClient;
    public constructor(param0: OkHttpClient);
    public intercept(param0: Chain): Response;
}
