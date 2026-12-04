import Checksum from '../../../java/util/zip/Checksum';
import Class from '../../../java/lang/Class';
import ByteBuffer from '../../../java/nio/ByteBuffer';
export default class Adler32 implements Checksum {
    public static class: Class<Adler32>;
    public constructor();
    public getValue(): number;
    public update(param0: number[], param1: number, param2: number): void;
    public update(param0: number[]): void;
    public reset(): void;
    public update(param0: number): void;
    public update(param0: ByteBuffer): void;
}
