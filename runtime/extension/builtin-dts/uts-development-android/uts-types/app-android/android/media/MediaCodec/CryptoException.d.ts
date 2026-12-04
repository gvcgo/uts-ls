import Class from '../../../java/lang/Class';
import RuntimeException from '../../../java/lang/RuntimeException';
export default class CryptoException extends RuntimeException {
    public static class: Class<CryptoException>;
    public static ERROR_SESSION_NOT_OPENED: number;
    public static ERROR_LOST_STATE: number;
    public static ERROR_UNSUPPORTED_OPERATION: number;
    public static ERROR_INSUFFICIENT_SECURITY: number;
    public static ERROR_KEY_EXPIRED: number;
    public static ERROR_FRAME_TOO_LARGE: number;
    public static ERROR_RESOURCE_BUSY: number;
    public static ERROR_INSUFFICIENT_OUTPUT_PROTECTION: number;
    public static ERROR_NO_KEY: number;
    public constructor(param0: number, param1: string);
    public getErrorCode(): number;
}
