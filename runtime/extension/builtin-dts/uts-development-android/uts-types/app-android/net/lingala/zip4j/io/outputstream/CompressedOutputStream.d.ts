import OutputStream from '../../../../../java/io/OutputStream';
import CipherOutputStream from '../../../../../net/lingala/zip4j/io/outputstream/CipherOutputStream';
import Class from '../../../../../java/lang/Class';
export default class CompressedOutputStream extends OutputStream {
    public static class: Class<CompressedOutputStream>;
    public constructor(param0: CipherOutputStream<any>);
    public write(param0: number[]): void;
    protected closeEntry(): void;
    public close(): void;
    public getCompressedSize(): number;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
}
