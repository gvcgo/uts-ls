import Class from '../../../java/lang/Class';
import RuntimeException from '../../../java/lang/RuntimeException';
export default class SessionException extends RuntimeException {
    public static class: Class<SessionException>;
    public static ERROR_UNKNOWN: number;
    public static ERROR_RESOURCE_CONTENTION: number;
    public constructor(param0: number, param1: string);
    public isTransient(): boolean;
    public getErrorCode(): number;
}
