import OutputStream from '../../java/io/OutputStream';
import DataOutput from '../../java/io/DataOutput';
import FilterOutputStream from '../../java/io/FilterOutputStream';
import Class from '../../java/lang/Class';
export default class DataOutputStream extends FilterOutputStream implements DataOutput {
    public static class: Class<DataOutputStream>;
    protected written: number;
    public constructor(param0: OutputStream);
    public writeShort(param0: number): void;
    public writeByte(param0: number): void;
    public writeChars(param0: string): void;
    public flush(): void;
    public writeUTF(param0: string): void;
    public writeBytes(param0: string): void;
    public write(param0: number): void;
    public writeDouble(param0: number): void;
    public writeFloat(param0: number): void;
    public writeInt(param0: number): void;
    public write(param0: number[]): void;
    public size(): number;
    public writeChar(param0: number): void;
    public writeLong(param0: number): void;
    public write(param0: number[], param1: number, param2: number): void;
    public writeBoolean(param0: boolean): void;
}
