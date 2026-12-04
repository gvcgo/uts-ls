import Call from '../../../dc/squareup/okhttp3/Call';
import Response from '../../../dc/squareup/okhttp3/Response';
import IOException from '../../../java/io/IOException';
import Class from '../../../java/lang/Class';
export default interface Callback {
    onFailure(param0: Call, param1: IOException): void;
    onResponse(param0: Call, param1: Response): void;
}
