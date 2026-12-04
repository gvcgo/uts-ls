import RecorderManagerStartOptions from '../../../../uts/sdk/modules/DCloudUniGetRecorderManager/RecorderManagerStartOptions';
import AudioCallback from '../../../../uts/sdk/modules/DCloudUniGetRecorderManager/AudioCallback';
import AbsAudio from '../../../../uts/sdk/modules/DCloudUniGetRecorderManager/AbsAudio';
import Class from '../../../../java/lang/Class';
export default class Mp3AacAudioRecorder implements AbsAudio, io.dcloud.uts.audio.recorder.HighGradeRecorder.Callback {
    public static class: Class<Mp3AacAudioRecorder>;
    public constructor(param0: RecorderManagerStartOptions, param1: string);
    public onReset(): void;
    public setRecoder(param0: io.dcloud.uts.audio.recorder.HighGradeRecorder): void;
    public onResume(): void;
    public getCallback(): AudioCallback | undefined;
    public pause(): void;
    public onStart(): void;
    public start(): void;
    public stop(): void;
    public getRecoder(): io.dcloud.uts.audio.recorder.HighGradeRecorder;
    public setAudioListener(param0: AudioCallback): void;
    public onStop(param0: number): void;
    public resume(): void;
    public setCallback(param0: AudioCallback | undefined): void;
    public onRecording(param0: number, param1: number): void;
    public onPause(): void;
    public onMaxDurationReached(): void;
}
