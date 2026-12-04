import OutputStream from '../../../java/io/OutputStream';
import Checksum from '../../../java/util/zip/Checksum';
import Class from '../../../java/lang/Class';
import FilterOutputStream from '../../../java/io/FilterOutputStream';
export default class CheckedOutputStream extends FilterOutputStream {
    public static class: Class<CheckedOutputStream>;
    public constructor(param0: OutputStream, param1: Checksum);
    public write(param0: number[]): void;
    public getChecksum(): Checksum;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
}
