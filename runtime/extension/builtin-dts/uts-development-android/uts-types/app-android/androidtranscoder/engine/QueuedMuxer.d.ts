import Listener from '../../androidtranscoder/engine/QueuedMuxer/Listener';
import MediaFormat from '../../android/media/MediaFormat';
import ByteBuffer from '../../java/nio/ByteBuffer';
import List from '../../java/util/List';
import MediaMuxer from '../../android/media/MediaMuxer';
import Class from '../../java/lang/Class';
import { SampleType } from '../../androidtranscoder/engine/QueuedMuxer/SampleType';
import BufferInfo from '../../android/media/MediaCodec/BufferInfo';
export default class QueuedMuxer {
    public static class: Class<QueuedMuxer>;
    static Listener: typeof Listener;
    static SampleType: typeof SampleType;
    public constructor(param0: MediaMuxer, param1: Listener);
    public writeSampleData(param0: SampleType, param1: ByteBuffer, param2: BufferInfo): void;
    public setOutputFormat(param0: SampleType, param1: MediaFormat): void;
}
