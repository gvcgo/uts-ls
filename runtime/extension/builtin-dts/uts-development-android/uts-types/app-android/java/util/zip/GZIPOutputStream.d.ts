import OutputStream from '../../../java/io/OutputStream';
import CRC32 from '../../../java/util/zip/CRC32';
import Class from '../../../java/lang/Class';
import DeflaterOutputStream from '../../../java/util/zip/DeflaterOutputStream';
export default class GZIPOutputStream extends DeflaterOutputStream {
    public static class: Class<GZIPOutputStream>;
    protected crc: CRC32;
    public constructor(param0: OutputStream, param1: number, param2: boolean);
    public constructor(param0: OutputStream);
    public constructor(param0: OutputStream, param1: number);
    public constructor(param0: OutputStream, param1: boolean);
    public write(param0: number[]): void;
    public finish(): void;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
}
