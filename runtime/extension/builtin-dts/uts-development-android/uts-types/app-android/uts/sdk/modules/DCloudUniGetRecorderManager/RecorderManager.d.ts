import RecorderManagerStartOptions from '../../../../uts/sdk/modules/DCloudUniGetRecorderManager/RecorderManagerStartOptions';
import Function1 from '../../../../kotlin/jvm/functions/Function1';
import Class from '../../../../java/lang/Class';
export default interface RecorderManager {
    onPause(param0: Function1<any>): void;
    onFrameRecorded(param0: Function1<any>): void;
    pause(): void;
    onStop(param0: Function1<any>): void;
    onResume(param0: Function1<any>): void;
    stop(): void;
    resume(): void;
    start(param0: RecorderManagerStartOptions): void;
    onError(param0: Function1<any>): void;
    onStart(param0: Function1<any>): void;
}
