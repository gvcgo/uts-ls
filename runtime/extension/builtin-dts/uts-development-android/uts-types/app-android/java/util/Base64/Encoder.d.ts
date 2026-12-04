import OutputStream from '../../../java/io/OutputStream';
import Class from '../../../java/lang/Class';
import ByteBuffer from '../../../java/nio/ByteBuffer';
export default class Encoder {
    public static class: Class<Encoder>;
    public encodeToString(param0: number[]): string;
    public encode(param0: number[], param1: number[]): number;
    public encode(param0: number[]): number[];
    public wrap(param0: OutputStream): OutputStream;
    public withoutPadding(): Encoder;
    public encode(param0: ByteBuffer): ByteBuffer;
}
