import Chain from '../../../dc/squareup/okhttp3/Interceptor/Chain';
import Response from '../../../dc/squareup/okhttp3/Response';
import Class from '../../../java/lang/Class';
export default interface Interceptor {
    static Chain: typeof Chain;
    intercept(param0: Chain): Response;
}
