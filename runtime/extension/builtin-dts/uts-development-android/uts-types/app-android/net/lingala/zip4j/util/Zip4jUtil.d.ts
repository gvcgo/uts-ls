import AbstractFileHeader from '../../../../net/lingala/zip4j/model/AbstractFileHeader';
import { CompressionMethod } from '../../../../net/lingala/zip4j/model/enums/CompressionMethod';
import File from '../../../../java/io/File';
import Class from '../../../../java/lang/Class';
import InputStream from '../../../../java/io/InputStream';
export default class Zip4jUtil {
    public static class: Class<Zip4jUtil>;
    public constructor();
    public static epochToExtendedDosTime(param0: number): number;
    public static readFully(param0: InputStream, param1: number[]): number;
    public static createDirectoryIfNotExists(param0: File): boolean;
    public static convertCharArrayToByteArray(param0: string[], param1: boolean): number[];
    public static isStringNotNullAndNotEmpty(param0: string): boolean;
    public static getCompressionMethod(param0: AbstractFileHeader): CompressionMethod;
    public static isStringNullOrEmpty(param0: string): boolean;
    public static dosToExtendedEpochTme(param0: number): number;
    public static readFully(param0: InputStream, param1: number[], param2: number, param3: number): number;
}
