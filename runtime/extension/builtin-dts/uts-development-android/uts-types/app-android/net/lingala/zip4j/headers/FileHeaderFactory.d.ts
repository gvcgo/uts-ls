import ZipParameters from '../../../../net/lingala/zip4j/model/ZipParameters';
import AESExtraDataRecord from '../../../../net/lingala/zip4j/model/AESExtraDataRecord';
import LocalFileHeader from '../../../../net/lingala/zip4j/model/LocalFileHeader';
import Charset from '../../../../java/nio/charset/Charset';
import Class from '../../../../java/lang/Class';
import RawIO from '../../../../net/lingala/zip4j/util/RawIO';
import FileHeader from '../../../../net/lingala/zip4j/model/FileHeader';
export default class FileHeaderFactory {
    public static class: Class<FileHeaderFactory>;
    public constructor();
    public generateLocalFileHeader(param0: FileHeader): LocalFileHeader;
    public generateFileHeader(param0: ZipParameters, param1: boolean, param2: number, param3: Charset, param4: RawIO): FileHeader;
}
