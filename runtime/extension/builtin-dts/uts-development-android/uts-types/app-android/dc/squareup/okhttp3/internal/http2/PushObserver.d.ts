import { ErrorCode } from '../../../../../dc/squareup/okhttp3/internal/http2/ErrorCode';
import List from '../../../../../java/util/List';
import BufferedSource from '../../../../../dc/squareup/okio/BufferedSource';
import Class from '../../../../../java/lang/Class';
export default interface PushObserver {
    static CANCEL: PushObserver;
    onRequest(param0: number, param1: List<any>): boolean;
    onHeaders(param0: number, param1: List<any>, param2: boolean): boolean;
    onData(param0: number, param1: BufferedSource, param2: number, param3: boolean): boolean;
    onReset(param0: number, param1: ErrorCode): void;
}
