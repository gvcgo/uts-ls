import Class from '../../java/lang/Class';
import Exception from '../../java/lang/Exception';
export default interface Listener {
    onTranscodeCompleted(): void;
    onTranscodeFailed(param0: Exception): void;
    onTranscodeProgress(param0: number): void;
    onTranscodeCanceled(): void;
}
