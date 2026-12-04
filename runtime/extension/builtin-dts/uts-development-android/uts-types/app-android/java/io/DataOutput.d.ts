import Class from '../../java/lang/Class';
export default interface DataOutput {
    writeShort(param0: number): void;
    writeByte(param0: number): void;
    writeChars(param0: string): void;
    writeUTF(param0: string): void;
    write(param0: number): void;
    writeBytes(param0: string): void;
    writeDouble(param0: number): void;
    writeFloat(param0: number): void;
    writeInt(param0: number): void;
    write(param0: number[]): void;
    writeChar(param0: number): void;
    writeLong(param0: number): void;
    write(param0: number[], param1: number, param2: number): void;
    writeBoolean(param0: boolean): void;
}
