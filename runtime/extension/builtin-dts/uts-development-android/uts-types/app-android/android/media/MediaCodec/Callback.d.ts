import MediaCodec from '../../../android/media/MediaCodec';
import MediaFormat from '../../../android/media/MediaFormat';
import Class from '../../../java/lang/Class';
import CodecException from '../../../android/media/MediaCodec/CodecException';
import BufferInfo from '../../../android/media/MediaCodec/BufferInfo';
export default class Callback {
    public static class: Class<Callback>;
    public constructor();
    public onError(param0: MediaCodec, param1: CodecException): void;
    public onInputBufferAvailable(param0: MediaCodec, param1: number): void;
    public onOutputBufferAvailable(param0: MediaCodec, param1: number, param2: BufferInfo): void;
    public onOutputFormatChanged(param0: MediaCodec, param1: MediaFormat): void;
}
