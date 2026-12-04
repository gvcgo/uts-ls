import Class from '../../../java/lang/Class';
import Exception from '../../../java/lang/Exception';
export default class ImsException extends Exception {
    public static class: Class<ImsException>;
    public static CODE_ERROR_INVALID_SUBSCRIPTION: number;
    public static CODE_ERROR_UNSPECIFIED: number;
    public static CODE_ERROR_UNSUPPORTED_OPERATION: number;
    public static CODE_ERROR_SERVICE_UNAVAILABLE: number;
    public constructor();
    public getCode(): number;
}
