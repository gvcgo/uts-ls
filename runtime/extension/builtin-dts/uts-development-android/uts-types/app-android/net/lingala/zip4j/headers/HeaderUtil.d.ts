import List from '../../../../java/util/List';
import Charset from '../../../../java/nio/charset/Charset';
import Class from '../../../../java/lang/Class';
import ZipModel from '../../../../net/lingala/zip4j/model/ZipModel';
import FileHeader from '../../../../net/lingala/zip4j/model/FileHeader';
export default class HeaderUtil {
    public static class: Class<HeaderUtil>;
    public constructor();
    public static getOffsetStartOfCentralDirectory(param0: ZipModel): number;
    public static decodeStringWithCharset(param0: number[], param1: boolean, param2: Charset): string;
    public static getFileHeadersUnderDirectory(param0: List<any>, param1: string): List<any>;
    public static getFileHeader(param0: ZipModel, param1: string): FileHeader;
    public static getTotalUncompressedSizeOfAllFileHeaders(param0: List<any>): number;
    public static getBytesFromString(param0: string, param1: Charset): number[];
}
