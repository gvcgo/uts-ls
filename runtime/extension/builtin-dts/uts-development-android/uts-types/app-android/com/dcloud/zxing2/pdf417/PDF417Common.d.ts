import Collection from '../../../../java/util/Collection';
import Class from '../../../../java/lang/Class';
export default class PDF417Common {
    public static class: Class<PDF417Common>;
    public static NUMBER_OF_CODEWORDS: number;
    public static BARS_IN_MODULE: number;
    public static MAX_ROWS_IN_BARCODE: number;
    public static MAX_CODEWORDS_IN_BARCODE: number;
    public static MODULES_IN_CODEWORD: number;
    public static MODULES_IN_STOP_PATTERN: number;
    public static MIN_ROWS_IN_BARCODE: number;
    public static SYMBOL_TABLE: number[];
    public static getBitCountSum(param0: number[]): number;
    public static getCodeword(param0: number): number;
    public static toIntArray(param0: Collection<any>): number[];
}
