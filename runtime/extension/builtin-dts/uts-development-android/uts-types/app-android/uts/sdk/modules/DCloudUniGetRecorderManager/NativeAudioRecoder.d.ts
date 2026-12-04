import RecorderManagerStartOptions from '../../../../uts/sdk/modules/DCloudUniGetRecorderManager/RecorderManagerStartOptions';
import AudioCallback from '../../../../uts/sdk/modules/DCloudUniGetRecorderManager/AudioCallback';
import AbsAudio from '../../../../uts/sdk/modules/DCloudUniGetRecorderManager/AbsAudio';
import AudioOnError from '../../../../uts/sdk/modules/DCloudUniGetRecorderManager/AudioOnError';
import Class from '../../../../java/lang/Class';
import MediaRecorder from '../../../../android/media/MediaRecorder';
import 1 from '../../../../uts/sdk/modules/DCloudUniGetRecorderManager/NativeAudioRecoder/1';
export default class NativeAudioRecoder implements AbsAudio {
    public static class: Class<NativeAudioRecoder>;
    static 1: typeof 1;
    public constructor(param0: RecorderManagerStartOptions, param1: string, param2: AudioCallback);
    public pause(): void;
    public setMCallback(param0: AudioCallback | undefined): void;
    public getMErrorCallback(): AudioOnError;
    public start(): void;
    public getMCallback(): AudioCallback | undefined;
    public stop(): void;
    public setAudioListener(param0: AudioCallback): void;
    public resume(): void;
    public setMErrorCallback(param0: AudioOnError): void;
    public getMRecorder(): MediaRecorder;
    public setMRecorder(param0: MediaRecorder): void;
}
