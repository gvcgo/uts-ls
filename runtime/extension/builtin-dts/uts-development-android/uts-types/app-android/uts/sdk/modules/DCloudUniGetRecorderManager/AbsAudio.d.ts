import AudioCallback from '../../../../uts/sdk/modules/DCloudUniGetRecorderManager/AudioCallback';
import Class from '../../../../java/lang/Class';
export default interface AbsAudio {
    pause(): void;
    start(): void;
    stop(): void;
    setAudioListener(param0: AudioCallback): void;
    resume(): void;
}
