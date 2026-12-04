import Dimension from '../../../../../com/dcloud/zxing2/Dimension';
import Class from '../../../../../java/lang/Class';
import { SymbolShapeHint } from '../../../../../com/dcloud/zxing2/datamatrix/encoder/SymbolShapeHint';
export default class SymbolInfo {
    public static class: Class<SymbolInfo>;
    public matrixHeight: number;
    public matrixWidth: number;
    public static PROD_SYMBOLS: SymbolInfo[];
    public constructor(param0: boolean, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number);
    public constructor(param0: boolean, param1: number, param2: number, param3: number, param4: number, param5: number);
    public toString(): string;
    public getSymbolDataWidth(): number;
    public getHorizontalDataRegions(): number;
    public getInterleavedBlockCount(): number;
    public getVerticalDataRegions(): number;
    public getDataCapacity(): number;
    public getErrorCodewords(): number;
    public getErrorLengthForInterleavedBlock(param0: number): number;
    public getSymbolHeight(): number;
    public getSymbolWidth(): number;
    public getDataLengthForInterleavedBlock(param0: number): number;
    public getSymbolDataHeight(): number;
    public getCodewordCount(): number;
    public static lookup(param0: number): SymbolInfo;
    public static overrideSymbolSet(param0: SymbolInfo[]): void;
    public static lookup(param0: number, param1: boolean, param2: boolean): SymbolInfo;
    public static lookup(param0: number, param1: SymbolShapeHint): SymbolInfo;
    public static lookup(param0: number, param1: SymbolShapeHint, param2: Dimension, param3: Dimension, param4: boolean): SymbolInfo;
}
