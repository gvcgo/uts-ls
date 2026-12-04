import OutputStream from '../../java/io/OutputStream';
import Class from '../../java/lang/Class';
import FilterOutputStream from '../../java/io/FilterOutputStream';
import Cipher from '../../javax/crypto/Cipher';
export default class CipherOutputStream extends FilterOutputStream {
    public static class: Class<CipherOutputStream>;
    protected constructor(param0: OutputStream);
    public constructor(param0: OutputStream, param1: Cipher);
    public write(param0: number[]): void;
    public flush(): void;
    public close(): void;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
}
