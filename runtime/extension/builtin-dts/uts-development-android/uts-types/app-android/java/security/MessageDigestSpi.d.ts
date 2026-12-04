import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import ByteBuffer from '../../java/nio/ByteBuffer';
export default class MessageDigestSpi {
    public static class: Class<MessageDigestSpi>;
    public constructor();
    protected engineDigest(): number[];
    protected engineUpdate(param0: ByteBuffer): void;
    protected engineGetDigestLength(): number;
    protected engineUpdate(param0: number): void;
    protected engineReset(): void;
    public clone(): Object;
    protected engineDigest(param0: number[], param1: number, param2: number): number;
    protected engineUpdate(param0: number[], param1: number, param2: number): void;
}
