import FilterInputStream from '../../java/io/FilterInputStream';
import DataInput from '../../java/io/DataInput';
import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class DataInputStream extends FilterInputStream implements DataInput {
    public static class: Class<DataInputStream>;
    public constructor(param0: InputStream);
    public skipBytes(param0: number): number;
    public readUnsignedByte(): number;
    public readFully(param0: number[], param1: number, param2: number): void;
    public read(param0: number[]): number;
    public readLong(): number;
    public read(): number;
    public readLine(): string;
    public readBoolean(): boolean;
    public readByte(): number;
    public readShort(): number;
    public readFully(param0: number[]): void;
    public readUTF(): string;
    public readFloat(): number;
    public readUnsignedShort(): number;
    public read(param0: number[], param1: number, param2: number): number;
    public readDouble(): number;
    public readChar(): string;
    public readInt(): number;
    public static readUTF(param0: DataInput): string;
}
