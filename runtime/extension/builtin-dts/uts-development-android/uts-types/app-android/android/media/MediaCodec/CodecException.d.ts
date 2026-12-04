import IllegalStateException from '../../../java/lang/IllegalStateException';
import Class from '../../../java/lang/Class';
export default class CodecException extends IllegalStateException {
    public static class: Class<CodecException>;
    public static ERROR_INSUFFICIENT_RESOURCE: number;
    public static ERROR_RECLAIMED: number;
    public constructor();
    public getDiagnosticInfo(): string;
    public isTransient(): boolean;
    public getErrorCode(): number;
    public isRecoverable(): boolean;
}
