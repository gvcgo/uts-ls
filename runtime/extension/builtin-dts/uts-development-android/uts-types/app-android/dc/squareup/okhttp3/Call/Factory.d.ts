import Call from '../../../../dc/squareup/okhttp3/Call';
import Request from '../../../../dc/squareup/okhttp3/Request';
import Class from '../../../../java/lang/Class';
export default interface Factory {
    newCall(param0: Request): Call;
}
