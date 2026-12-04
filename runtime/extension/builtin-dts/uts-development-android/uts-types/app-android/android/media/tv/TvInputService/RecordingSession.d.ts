import Context from '../../../../android/content/Context';
import Bundle from '../../../../android/os/Bundle';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
export default class RecordingSession {
    public static class: Class<RecordingSession>;
    public constructor(param0: Context);
    public onAppPrivateCommand(param0: string, param1: Bundle): void;
    public onResumeRecording(param0: Bundle): void;
    public onRelease(): void;
    public onStartRecording(param0: Uri, param1: Bundle): void;
    public onStopRecording(): void;
    public onPauseRecording(param0: Bundle): void;
    public onTune(param0: Uri): void;
    public notifyRecordingStopped(param0: Uri): void;
    public onTune(param0: Uri, param1: Bundle): void;
    public onStartRecording(param0: Uri): void;
    public notifyTuned(param0: Uri): void;
    public notifyError(param0: number): void;
}
