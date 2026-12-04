import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
export default class RecordingCallback {
    public static class: Class<RecordingCallback>;
    public constructor();
    public onTuned(param0: Uri): void;
    public onDisconnected(param0: string): void;
    public onConnectionFailed(param0: string): void;
    public onRecordingStopped(param0: Uri): void;
    public onError(param0: number): void;
}
