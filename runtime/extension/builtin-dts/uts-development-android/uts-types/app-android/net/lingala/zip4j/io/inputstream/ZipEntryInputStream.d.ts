import Class from '../../../../../java/lang/Class';
import InputStream from '../../../../../java/io/InputStream';
export default class ZipEntryInputStream extends InputStream {
    public static class: Class<ZipEntryInputStream>;
    public constructor(param0: InputStream, param1: number);
    public read(param0: number[]): number;
    public read(): number;
    public close(): void;
    public getNumberOfBytesRead(): number;
    public readRawFully(param0: number[]): number;
    public read(param0: number[], param1: number, param2: number): number;
}
