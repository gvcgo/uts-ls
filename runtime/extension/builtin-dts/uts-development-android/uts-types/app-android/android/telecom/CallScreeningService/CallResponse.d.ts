import Builder from '../../../android/telecom/CallScreeningService/CallResponse/Builder';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class CallResponse {
    public static class: Class<CallResponse>;
    public static CALL_COMPOSER_ATTACHMENT_LOCATION: number;
    public static CALL_COMPOSER_ATTACHMENT_PRIORITY: number;
    public static CALL_COMPOSER_ATTACHMENT_SUBJECT: number;
    public static CALL_COMPOSER_ATTACHMENT_PICTURE: number;
    static Builder: typeof Builder;
    public getRejectCall(): boolean;
    public equals(param0: Object): boolean;
    public getSilenceCall(): boolean;
    public getDisallowCall(): boolean;
    public getSkipNotification(): boolean;
    public getSkipCallLog(): boolean;
    public getCallComposerAttachmentsToShow(): number;
    public hashCode(): number;
}
