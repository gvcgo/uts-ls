import Class from '../../../java/lang/Class';
export default interface GroupCallCallback {
    static SIGNAL_STRENGTH_UNAVAILABLE: number;
    onBroadcastSignalStrengthUpdated(param0: number): void;
    onError(param0: number, param1: string): void;
    onGroupCallStateChanged(param0: number, param1: number): void;
}
