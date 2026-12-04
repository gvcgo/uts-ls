import Inflater from '../../../../../java/util/zip/Inflater';
import PushbackInputStream from '../../../../../java/io/PushbackInputStream';
import CipherInputStream from '../../../../../net/lingala/zip4j/io/inputstream/CipherInputStream';
import DecompressedInputStream from '../../../../../net/lingala/zip4j/io/inputstream/DecompressedInputStream';
import Class from '../../../../../java/lang/Class';
import InputStream from '../../../../../java/io/InputStream';
export default class InflaterInputStream extends DecompressedInputStream {
    public static class: Class<InflaterInputStream>;
    public constructor(param0: CipherInputStream<any>, param1: number);
    public pushBackInputStreamIfNecessary(param0: PushbackInputStream): number;
    public read(param0: number[]): number;
    public endOfEntryReached(param0: InputStream, param1: number): void;
    public read(): number;
    public read(param0: number[], param1: number, param2: number): number;
    public close(): void;
}
