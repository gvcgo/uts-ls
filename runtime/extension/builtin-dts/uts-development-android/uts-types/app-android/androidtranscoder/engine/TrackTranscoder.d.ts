import MediaFormat from '../../android/media/MediaFormat';
import Class from '../../java/lang/Class';
export default interface TrackTranscoder {
    getDeterminedFormat(): MediaFormat;
    stepPipeline(): boolean;
    getWrittenPresentationTimeUs(): number;
    setup(): void;
    isFinished(): boolean;
    release(): void;
}
