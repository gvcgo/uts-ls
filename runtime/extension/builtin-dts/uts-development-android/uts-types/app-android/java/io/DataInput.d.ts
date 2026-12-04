import Class from '../../java/lang/Class';
export default interface DataInput {
    skipBytes(param0: number): number;
    readUnsignedByte(): number;
    readFully(param0: number[], param1: number, param2: number): void;
    readLong(): number;
    readLine(): string;
    readBoolean(): boolean;
    readByte(): number;
    readShort(): number;
    readFully(param0: number[]): void;
    readUTF(): string;
    readFloat(): number;
    readUnsignedShort(): number;
    readDouble(): number;
    readChar(): string;
    readInt(): number;
}
