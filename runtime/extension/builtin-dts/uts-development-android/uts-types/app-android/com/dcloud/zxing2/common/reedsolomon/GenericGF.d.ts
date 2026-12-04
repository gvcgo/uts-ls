import GenericGFPoly from '../../../../../com/dcloud/zxing2/common/reedsolomon/GenericGFPoly';
import Class from '../../../../../java/lang/Class';
export default class GenericGF {
    public static class: Class<GenericGF>;
    public static AZTEC_DATA_6: GenericGF;
    public static AZTEC_DATA_8: GenericGF;
    public static AZTEC_PARAM: GenericGF;
    public static AZTEC_DATA_12: GenericGF;
    public static QR_CODE_FIELD_256: GenericGF;
    public static DATA_MATRIX_FIELD_256: GenericGF;
    public static AZTEC_DATA_10: GenericGF;
    public static MAXICODE_FIELD_64: GenericGF;
    public constructor(param0: number, param1: number, param2: number);
    public getGeneratorBase(): number;
    public toString(): string;
    public inverse(param0: number): number;
    public getSize(): number;
    public getOne(): GenericGFPoly;
    public buildMonomial(param0: number, param1: number): GenericGFPoly;
    public log(param0: number): number;
    public getZero(): GenericGFPoly;
    public multiply(param0: number, param1: number): number;
    public exp(param0: number): number;
    public static addOrSubtract(param0: number, param1: number): number;
}
