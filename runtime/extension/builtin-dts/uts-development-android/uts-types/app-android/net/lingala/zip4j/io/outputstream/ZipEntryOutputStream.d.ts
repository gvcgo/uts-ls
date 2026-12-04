import OutputStream from '../../../../../java/io/OutputStream';
import Class from '../../../../../java/lang/Class';
export default class ZipEntryOutputStream extends OutputStream {
    public static class: Class<ZipEntryOutputStream>;
    public constructor(param0: OutputStream);
    public getNumberOfBytesWrittenForThisEntry(): number;
    public write(param0: number[]): void;
    public closeEntry(): void;
    public close(): void;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
}
