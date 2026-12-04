import OutputStream from '../../../../java/io/OutputStream';
import ByteArrayOutputStream from '../../../../java/io/ByteArrayOutputStream';
import Zip64EndOfCentralDirectoryRecord from '../../../../net/lingala/zip4j/model/Zip64EndOfCentralDirectoryRecord';
import ZipModel from '../../../../net/lingala/zip4j/model/ZipModel';
import List from '../../../../java/util/List';
import LocalFileHeader from '../../../../net/lingala/zip4j/model/LocalFileHeader';
import Charset from '../../../../java/nio/charset/Charset';
import SplitOutputStream from '../../../../net/lingala/zip4j/io/outputstream/SplitOutputStream';
import Class from '../../../../java/lang/Class';
import RawIO from '../../../../net/lingala/zip4j/util/RawIO';
import FileHeader from '../../../../net/lingala/zip4j/model/FileHeader';
import Zip64EndOfCentralDirectoryLocator from '../../../../net/lingala/zip4j/model/Zip64EndOfCentralDirectoryLocator';
export default class HeaderWriter {
    public static class: Class<HeaderWriter>;
    public constructor();
    public finalizeZipFile(param0: ZipModel, param1: OutputStream, param2: Charset): void;
    public updateLocalFileHeader(param0: FileHeader, param1: ZipModel, param2: SplitOutputStream): void;
    public writeExtendedLocalHeader(param0: LocalFileHeader, param1: OutputStream): void;
    public finalizeZipFileWithoutValidations(param0: ZipModel, param1: OutputStream, param2: Charset): void;
    public writeLocalFileHeader(param0: ZipModel, param1: LocalFileHeader, param2: OutputStream, param3: Charset): void;
}
