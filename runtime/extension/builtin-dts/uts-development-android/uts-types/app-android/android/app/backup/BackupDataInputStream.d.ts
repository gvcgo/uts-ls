import Class from '../../../java/lang/Class';
import InputStream from '../../../java/io/InputStream';
export default class BackupDataInputStream extends InputStream {
    public static class: Class<BackupDataInputStream>;
    public constructor();
    public getKey(): string;
    public read(param0: number[]): number;
    public size(): number;
    public read(): number;
    public read(param0: number[], param1: number, param2: number): number;
}
