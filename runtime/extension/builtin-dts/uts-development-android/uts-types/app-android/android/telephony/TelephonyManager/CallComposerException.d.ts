import IOException from '../../../java/io/IOException';
import Class from '../../../java/lang/Class';
import Exception from '../../../java/lang/Exception';
export default class CallComposerException extends Exception {
    public static class: Class<CallComposerException>;
    public static ERROR_REMOTE_END_CLOSED: number;
    public static ERROR_UNKNOWN: number;
    public static ERROR_INPUT_CLOSED: number;
    public static ERROR_AUTHENTICATION_FAILED: number;
    public static ERROR_NETWORK_UNAVAILABLE: number;
    public static ERROR_FILE_TOO_LARGE: number;
    public static ERROR_IO_EXCEPTION: number;
    public constructor(param0: number, param1: IOException);
    public getErrorCode(): number;
    public getIOException(): IOException;
}
