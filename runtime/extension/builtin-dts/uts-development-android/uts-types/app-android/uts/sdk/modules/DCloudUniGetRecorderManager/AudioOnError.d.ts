import AudioCallback from '../../../../uts/sdk/modules/DCloudUniGetRecorderManager/AudioCallback';
import OnErrorListener from '../../../../android/media/MediaRecorder/OnErrorListener';
import Class from '../../../../java/lang/Class';
import MediaRecorder from '../../../../android/media/MediaRecorder';
export default class AudioOnError implements OnErrorListener {
    public static class: Class<AudioOnError>;
    public constructor();
    public getAudioCallback(): AudioCallback | undefined;
    public onError(param0: MediaRecorder, param1: number, param2: number): void;
    public setAudioCallback(param0: AudioCallback | undefined): void;
}
