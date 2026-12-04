import IllegalStateException from '../../../java/lang/IllegalStateException';
import Class from '../../../java/lang/Class';
export default class MediaDrmStateException extends IllegalStateException {
    public static class: Class<MediaDrmStateException>;
    public constructor();
    public getDiagnosticInfo(): string;
    public isTransient(): boolean;
    public getErrorCode(): number;
}
