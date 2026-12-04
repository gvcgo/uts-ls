import TrackTranscoder from '../../androidtranscoder/engine/TrackTranscoder';
import MediaFormat from '../../android/media/MediaFormat';
import QueuedMuxer from '../../androidtranscoder/engine/QueuedMuxer';
import ByteBuffer from '../../java/nio/ByteBuffer';
import Class from '../../java/lang/Class';
import { SampleType } from '../../androidtranscoder/engine/QueuedMuxer/SampleType';
import MediaExtractor from '../../android/media/MediaExtractor';
import BufferInfo from '../../android/media/MediaCodec/BufferInfo';
export default class PassThroughTrackTranscoder implements TrackTranscoder {
    public static class: Class<PassThroughTrackTranscoder>;
    public static $assertionsDisabled: boolean;
    public constructor(param0: MediaExtractor, param1: number, param2: QueuedMuxer, param3: SampleType);
    public stepPipeline(): boolean;
    public setup(): void;
    public release(): void;
    public getDeterminedFormat(): MediaFormat;
    public getWrittenPresentationTimeUs(): number;
    public isFinished(): boolean;
}
