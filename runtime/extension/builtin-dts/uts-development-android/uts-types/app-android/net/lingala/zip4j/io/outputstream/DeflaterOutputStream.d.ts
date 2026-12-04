import CipherOutputStream from '../../../../../net/lingala/zip4j/io/outputstream/CipherOutputStream';
import { CompressionLevel } from '../../../../../net/lingala/zip4j/model/enums/CompressionLevel';
import CompressedOutputStream from '../../../../../net/lingala/zip4j/io/outputstream/CompressedOutputStream';
import Class from '../../../../../java/lang/Class';
import Deflater from '../../../../../java/util/zip/Deflater';
export default class DeflaterOutputStream extends CompressedOutputStream {
    public static class: Class<DeflaterOutputStream>;
    protected deflater: Deflater;
    public constructor(param0: CipherOutputStream<any>, param1: CompressionLevel, param2: number);
    public write(param0: number[]): void;
    public closeEntry(): void;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
}
