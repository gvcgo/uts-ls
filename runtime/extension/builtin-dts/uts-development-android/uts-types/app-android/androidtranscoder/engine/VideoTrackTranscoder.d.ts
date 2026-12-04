import TrackTranscoder from '../../androidtranscoder/engine/TrackTranscoder';
import MediaFormat from '../../android/media/MediaFormat';
import QueuedMuxer from '../../androidtranscoder/engine/QueuedMuxer';
import InputSurface from '../../androidtranscoder/engine/InputSurface';
import OutputSurface from '../../androidtranscoder/engine/OutputSurface';
import ByteBuffer from '../../java/nio/ByteBuffer';
import MediaCodec from '../../android/media/MediaCodec';
import Class from '../../java/lang/Class';
import MediaExtractor from '../../android/media/MediaExtractor';
import BufferInfo from '../../android/media/MediaCodec/BufferInfo';
export default class VideoTrackTranscoder implements TrackTranscoder {
    public static class: Class<VideoTrackTranscoder>;
    public currentSecond: number;
    public currentFrameCount: number;
    public constructor(param0: MediaExtractor, param1: number, param2: MediaFormat, param3: QueuedMuxer);
    public stepPipeline(): boolean;
    public release(): void;
    public getDeterminedFormat(): MediaFormat;
    public getWrittenPresentationTimeUs(): number;
    public isFinished(): boolean;
    public setup(): void;
}
