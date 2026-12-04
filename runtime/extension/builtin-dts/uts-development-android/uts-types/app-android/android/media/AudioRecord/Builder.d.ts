import Context from '../../../android/content/Context';
import AudioPlaybackCaptureConfiguration from '../../../android/media/AudioPlaybackCaptureConfiguration';
import AudioFormat from '../../../android/media/AudioFormat';
import AudioRecord from '../../../android/media/AudioRecord';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setBufferSizeInBytes(param0: number): Builder;
    public setPrivacySensitive(param0: boolean): Builder;
    public build(): AudioRecord;
    public setContext(param0: Context): Builder;
    public setAudioFormat(param0: AudioFormat): Builder;
    public setAudioSource(param0: number): Builder;
    public setAudioPlaybackCaptureConfig(param0: AudioPlaybackCaptureConfiguration): Builder;
}
