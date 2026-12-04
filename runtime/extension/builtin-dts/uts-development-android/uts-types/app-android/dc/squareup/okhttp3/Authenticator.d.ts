import Route from '../../../dc/squareup/okhttp3/Route';
import Request from '../../../dc/squareup/okhttp3/Request';
import Response from '../../../dc/squareup/okhttp3/Response';
import Class from '../../../java/lang/Class';
export default interface Authenticator {
    static NONE: Authenticator;
    authenticate(param0: Route, param1: Response): Request;
}
