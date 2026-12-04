import Class from '../../../java/lang/Class';
import ByteBuffer from '../../../java/nio/ByteBuffer';
import InputStream from '../../../java/io/InputStream';
export default class Decoder {
    public static class: Class<Decoder>;
    public wrap(param0: InputStream): InputStream;
    public decode(param0: number[], param1: number[]): number;
    public decode(param0: string): number[];
    public decode(param0: number[]): number[];
    public decode(param0: ByteBuffer): ByteBuffer;
}
