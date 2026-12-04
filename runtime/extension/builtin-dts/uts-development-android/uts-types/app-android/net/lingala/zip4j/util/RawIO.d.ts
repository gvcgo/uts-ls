import OutputStream from '../../../../java/io/OutputStream';
import RandomAccessFile from '../../../../java/io/RandomAccessFile';
import Class from '../../../../java/lang/Class';
import InputStream from '../../../../java/io/InputStream';
export default class RawIO {
    public static class: Class<RawIO>;
    public constructor();
    public readShortLittleEndian(param0: number[], param1: number): number;
    public readLongLittleEndian(param0: InputStream, param1: number): number;
    public writeShortLittleEndian(param0: OutputStream, param1: number): void;
    public writeLongLittleEndian(param0: OutputStream, param1: number): void;
    public readIntLittleEndian(param0: number[], param1: number): number;
    public readShortLittleEndian(param0: InputStream): number;
    public writeLongLittleEndian(param0: number[], param1: number, param2: number): void;
    public readIntLittleEndian(param0: InputStream): number;
    public writeShortLittleEndian(param0: number[], param1: number, param2: number): void;
    public writeIntLittleEndian(param0: OutputStream, param1: number): void;
    public readShortLittleEndian(param0: RandomAccessFile): number;
    public writeIntLittleEndian(param0: number[], param1: number, param2: number): void;
    public readLongLittleEndian(param0: number[], param1: number): number;
    public readIntLittleEndian(param0: number[]): number;
    public readIntLittleEndian(param0: RandomAccessFile): number;
    public readLongLittleEndian(param0: InputStream): number;
    public readLongLittleEndian(param0: RandomAccessFile): number;
    public readLongLittleEndian(param0: RandomAccessFile, param1: number): number;
}
