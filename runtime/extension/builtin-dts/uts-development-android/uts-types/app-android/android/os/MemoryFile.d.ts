import OutputStream from '../../java/io/OutputStream';
import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class MemoryFile {
    public static class: Class<MemoryFile>;
    public constructor(param0: string, param1: number);
    public isPurgingAllowed(): boolean;
    public close(): void;
    public allowPurging(param0: boolean): boolean;
    public getOutputStream(): OutputStream;
    public getInputStream(): InputStream;
    public length(): number;
    public readBytes(param0: number[], param1: number, param2: number, param3: number): number;
    public writeBytes(param0: number[], param1: number, param2: number, param3: number): void;
}
