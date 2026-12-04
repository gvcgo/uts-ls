import Buffer from '../../java/nio/Buffer';
import Class from '../../java/lang/Class';
export default class ETC1 {
    public static class: Class<ETC1>;
    public static ENCODED_BLOCK_SIZE: number;
    public static ETC1_RGB8_OES: number;
    public static DECODED_BLOCK_SIZE: number;
    public static ETC_PKM_HEADER_SIZE: number;
    public constructor();
    public static getWidth(param0: Buffer): number;
    public static encodeImage(param0: Buffer, param1: number, param2: number, param3: number, param4: number, param5: Buffer): void;
    public static decodeImage(param0: Buffer, param1: Buffer, param2: number, param3: number, param4: number, param5: number): void;
    public static formatHeader(param0: Buffer, param1: number, param2: number): void;
    public static decodeBlock(param0: Buffer, param1: Buffer): void;
    public static getHeight(param0: Buffer): number;
    public static getEncodedDataSize(param0: number, param1: number): number;
    public static isValid(param0: Buffer): boolean;
    public static encodeBlock(param0: Buffer, param1: number, param2: Buffer): void;
}
