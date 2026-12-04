import { ErrorCode } from '../../../../../dc/squareup/okhttp3/internal/http2/ErrorCode';
import Class from '../../../../../java/lang/Class';
import IOException from '../../../../../java/io/IOException';
export default class StreamResetException extends IOException {
    public static class: Class<StreamResetException>;
    public errorCode: ErrorCode;
    public constructor(param0: ErrorCode);
}
