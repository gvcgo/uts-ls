import MediaFormat from '../../android/media/MediaFormat';
import FileDescriptor from '../../java/io/FileDescriptor';
import Class from '../../java/lang/Class';
import BufferInfo from '../../android/media/MediaCodec/BufferInfo';
import ByteBuffer from '../../java/nio/ByteBuffer';
import OutputFormat from '../../android/media/MediaMuxer/OutputFormat';
export default class MediaMuxer {
    public static class: Class<MediaMuxer>;
    static OutputFormat: typeof OutputFormat;
    public constructor(param0: string, param1: number);
    public constructor(param0: FileDescriptor, param1: number);
    protected finalize(): void;
    public setOrientationHint(param0: number): void;
    public start(): void;
    public stop(): void;
    public addTrack(param0: MediaFormat): number;
    public writeSampleData(param0: number, param1: ByteBuffer, param2: BufferInfo): void;
    public release(): void;
    public setLocation(param0: number, param1: number): void;
}
