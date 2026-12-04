import Class from '../../../java/lang/Class';
import ByteBuffer from '../../../java/nio/ByteBuffer';
export default class LinearBlock {
    public static class: Class<LinearBlock>;
    public isMappable(): boolean;
    public recycle(): void;
    protected finalize(): void;
    public map(): ByteBuffer;
    public static obtain(param0: number, param1: string[]): LinearBlock;
    public static isCodecCopyFreeCompatible(param0: string[]): boolean;
}
