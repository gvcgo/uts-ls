import Checksum from '../../../java/util/zip/Checksum';
import FilterInputStream from '../../../java/io/FilterInputStream';
import Class from '../../../java/lang/Class';
import InputStream from '../../../java/io/InputStream';
export default class CheckedInputStream extends FilterInputStream {
    public static class: Class<CheckedInputStream>;
    public constructor(param0: InputStream, param1: Checksum);
    public read(param0: number[]): number;
    public getChecksum(): Checksum;
    public read(): number;
    public skip(param0: number): number;
    public read(param0: number[], param1: number, param2: number): number;
}
