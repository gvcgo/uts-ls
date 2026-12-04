import Context from '../../../android/content/Context';
import Bundle from '../../../android/os/Bundle';
import Handler from '../../../android/os/Handler';
import Uri from '../../../android/net/Uri';
import RecordingCallback from '../../../android/media/tv/TvRecordingClient/RecordingCallback';
import Class from '../../../java/lang/Class';
export default class TvRecordingClient {
    public static class: Class<TvRecordingClient>;
    static RecordingCallback: typeof RecordingCallback;
    public constructor(param0: Context, param1: string, param2: RecordingCallback, param3: Handler);
    public tune(param0: string, param1: Uri, param2: Bundle): void;
    public release(): void;
    public stopRecording(): void;
    public sendAppPrivateCommand(param0: string, param1: Bundle): void;
    public tune(param0: string, param1: Uri): void;
    public resumeRecording(): void;
    public startRecording(param0: Uri, param1: Bundle): void;
    public pauseRecording(): void;
    public pauseRecording(param0: Bundle): void;
    public resumeRecording(param0: Bundle): void;
    public startRecording(param0: Uri): void;
}
