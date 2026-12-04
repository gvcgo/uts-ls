import Throwable from '../../../../../java/lang/Throwable';
import ExceptionType from '../../../../../com/dcloud/android/downloader/exception/DownloadException/ExceptionType';
import Class from '../../../../../java/lang/Class';
import RuntimeException from '../../../../../java/lang/RuntimeException';
export default class DownloadException extends RuntimeException {
    public static class: Class<DownloadException>;
    public static EXCEPTION_URL_ERROR: number;
    public static EXCEPTION_URL_NULL: number;
    public static EXCEPTION_FILE_SIZE_ZERO: number;
    public static EXCEPTION_SERVER_SUPPORT_CODE: number;
    public static EXCEPTION_SERVER_ERROR: number;
    public static EXCEPTION_PROTOCOL: number;
    public static EXCEPTION_IO_EXCEPTION: number;
    public static EXCEPTION_PATH_NULL: number;
    public static EXCEPTION_PAUSE: number;
    public static EXCEPTION_OTHER: number;
    static ExceptionType: typeof ExceptionType;
    public constructor(param0: number);
    public constructor(param0: number, param1: string);
    public constructor(param0: number, param1: Throwable);
    public constructor(param0: number, param1: string, param2: Throwable);
    public getCode(): number;
    public setCode(param0: number): void;
}
