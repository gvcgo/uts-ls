import PushbackInputStream from '../../../java/io/PushbackInputStream';
import Class from '../../../java/lang/Class';
import BOM from '../../../org/mozilla/universalchardet/UnicodeBOMInputStream/BOM';
import InputStream from '../../../java/io/InputStream';
export default class UnicodeBOMInputStream extends InputStream {
    public static class: Class<UnicodeBOMInputStream>;
    static BOM: typeof BOM;
    public constructor(param0: InputStream, param1: boolean);
    public constructor(param0: InputStream);
    public read(param0: number[]): number;
    public read(): number;
    public skip(param0: number): number;
    public close(): void;
    public skipBOM(): UnicodeBOMInputStream;
    public getBOM(): BOM;
    public mark(param0: number): void;
    public available(): number;
    public read(param0: number[], param1: number, param2: number): number;
    public reset(): void;
    public markSupported(): boolean;
}
