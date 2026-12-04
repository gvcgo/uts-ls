import LinearBlock from '../../../android/media/MediaCodec/LinearBlock';
import MediaFormat from '../../../android/media/MediaFormat';
import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
import HardwareBuffer from '../../../android/hardware/HardwareBuffer';
export default class OutputFrame {
    public static class: Class<OutputFrame>;
    public constructor();
    public getHardwareBuffer(): HardwareBuffer;
    public getPresentationTimeUs(): number;
    public getFlags(): number;
    public getChangedKeys(): Set<any>;
    public getLinearBlock(): LinearBlock;
    public getFormat(): MediaFormat;
}
