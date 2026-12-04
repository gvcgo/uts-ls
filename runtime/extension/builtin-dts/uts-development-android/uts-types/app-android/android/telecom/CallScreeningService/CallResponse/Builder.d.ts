import CallResponse from '../../../../android/telecom/CallScreeningService/CallResponse';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setSilenceCall(param0: boolean): Builder;
    public build(): CallResponse;
    public setSkipCallLog(param0: boolean): Builder;
    public setDisallowCall(param0: boolean): Builder;
    public setCallComposerAttachmentsToShow(param0: number): Builder;
    public setSkipNotification(param0: boolean): Builder;
    public setRejectCall(param0: boolean): Builder;
}
