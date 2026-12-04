import InflaterInputStream from '../../../java/util/zip/InflaterInputStream';
import CRC32 from '../../../java/util/zip/CRC32';
import Class from '../../../java/lang/Class';
import InputStream from '../../../java/io/InputStream';
export default class GZIPInputStream extends InflaterInputStream {
    public static class: Class<GZIPInputStream>;
    protected eos: boolean;
    protected crc: CRC32;
    public static GZIP_MAGIC: number;
    public constructor(param0: InputStream);
    public constructor(param0: InputStream, param1: number);
    public read(param0: number[]): number;
    public read(): number;
    public read(param0: number[], param1: number, param2: number): number;
    public close(): void;
}
