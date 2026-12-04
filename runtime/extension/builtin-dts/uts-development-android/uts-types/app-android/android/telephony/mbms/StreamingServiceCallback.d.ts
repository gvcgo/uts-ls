import Class from '../../../java/lang/Class';
export default class StreamingServiceCallback {
    public static class: Class<StreamingServiceCallback>;
    public static SIGNAL_STRENGTH_UNAVAILABLE: number;
    public constructor();
    public onBroadcastSignalStrengthUpdated(param0: number): void;
    public onMediaDescriptionUpdated(): void;
    public onError(param0: number, param1: string): void;
    public onStreamStateUpdated(param0: number, param1: number): void;
    public onStreamMethodUpdated(param0: number): void;
}
