import RandomAccessFile from '../../../../java/io/RandomAccessFile';
import Zip64EndOfCentralDirectoryRecord from '../../../../net/lingala/zip4j/model/Zip64EndOfCentralDirectoryRecord';
import ZipModel from '../../../../net/lingala/zip4j/model/ZipModel';
import DataDescriptor from '../../../../net/lingala/zip4j/model/DataDescriptor';
import AESExtraDataRecord from '../../../../net/lingala/zip4j/model/AESExtraDataRecord';
import LocalFileHeader from '../../../../net/lingala/zip4j/model/LocalFileHeader';
import Charset from '../../../../java/nio/charset/Charset';
import EndOfCentralDirectoryRecord from '../../../../net/lingala/zip4j/model/EndOfCentralDirectoryRecord';
import CentralDirectory from '../../../../net/lingala/zip4j/model/CentralDirectory';
import FileHeader from '../../../../net/lingala/zip4j/model/FileHeader';
import Zip4jConfig from '../../../../net/lingala/zip4j/model/Zip4jConfig';
import AbstractFileHeader from '../../../../net/lingala/zip4j/model/AbstractFileHeader';
import List from '../../../../java/util/List';
import Zip64ExtendedInfo from '../../../../net/lingala/zip4j/model/Zip64ExtendedInfo';
import Class from '../../../../java/lang/Class';
import RawIO from '../../../../net/lingala/zip4j/util/RawIO';
import Zip64EndOfCentralDirectoryLocator from '../../../../net/lingala/zip4j/model/Zip64EndOfCentralDirectoryLocator';
import InputStream from '../../../../java/io/InputStream';
export default class HeaderReader {
    public static class: Class<HeaderReader>;
    public constructor();
    public readDataDescriptor(param0: InputStream, param1: boolean): DataDescriptor;
    public readAllHeaders(param0: RandomAccessFile, param1: Zip4jConfig): ZipModel;
    public readLocalFileHeader(param0: InputStream, param1: Charset): LocalFileHeader;
    public isDirectory(param0: number[], param1: string): boolean;
}
