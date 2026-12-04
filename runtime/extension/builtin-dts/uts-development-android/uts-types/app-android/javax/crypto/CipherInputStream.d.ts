import FilterInputStream from '../../java/io/FilterInputStream';
import Class from '../../java/lang/Class';
import Cipher from '../../javax/crypto/Cipher';
import InputStream from '../../java/io/InputStream';
export default class CipherInputStream extends FilterInputStream {
    public static class: Class<CipherInputStream>;
    public constructor(param0: InputStream, param1: Cipher);
    protected constructor(param0: InputStream);
    public read(param0: number[]): number;
    public read(): number;
    public available(): number;
    public skip(param0: number): number;
    public read(param0: number[], param1: number, param2: number): number;
    public close(): void;
    public markSupported(): boolean;
}
