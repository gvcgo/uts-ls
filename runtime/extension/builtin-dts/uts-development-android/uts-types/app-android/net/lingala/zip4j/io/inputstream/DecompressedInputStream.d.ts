import PushbackInputStream from '../../../../../java/io/PushbackInputStream';
import CipherInputStream from '../../../../../net/lingala/zip4j/io/inputstream/CipherInputStream';
import Class from '../../../../../java/lang/Class';
import InputStream from '../../../../../java/io/InputStream';
export default class DecompressedInputStream extends InputStream {
    public static class: Class<DecompressedInputStream>;
    protected oneByteBuffer: number[];
    public constructor(param0: CipherInputStream<any>);
    public pushBackInputStreamIfNecessary(param0: PushbackInputStream): number;
    public read(param0: number[]): number;
    public endOfEntryReached(param0: InputStream, param1: number): void;
    public read(): number;
    public read(param0: number[], param1: number, param2: number): number;
    public close(): void;
    protected getLastReadRawDataCache(): number[];
}
