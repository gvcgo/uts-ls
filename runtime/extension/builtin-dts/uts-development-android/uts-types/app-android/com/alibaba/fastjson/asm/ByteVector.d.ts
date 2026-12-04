import Class from '../../../../java/lang/Class';
export default class ByteVector {
    public static class: Class<ByteVector>;
    public length: number;
    public data: number[];
    public constructor(param0: number);
    public constructor();
    public putShort(param0: number): ByteVector;
    public put12(param0: number, param1: number): ByteVector;
    public putByte(param0: number): ByteVector;
    public put11(param0: number, param1: number): ByteVector;
    public putUTF8(param0: string): ByteVector;
    public putInt(param0: number): ByteVector;
    public putByteArray(param0: number[], param1: number, param2: number): ByteVector;
}
