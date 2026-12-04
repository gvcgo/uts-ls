import CharSequence from '../../../../../java/lang/CharSequence';
import Dimension from '../../../../../com/dcloud/zxing2/Dimension';
import { SymbolShapeHint } from '../../../../../com/dcloud/zxing2/datamatrix/encoder/SymbolShapeHint';
import Class from '../../../../../java/lang/Class';
export default class HighLevelEncoder {
    public static class: Class<HighLevelEncoder>;
    public static C40_ENCODATION: number;
    public static LATCH_TO_EDIFACT: string;
    public static LATCH_TO_C40: string;
    public static BASE256_ENCODATION: number;
    public static X12_UNLATCH: string;
    public static ASCII_ENCODATION: number;
    public static LATCH_TO_BASE256: string;
    public static X12_ENCODATION: number;
    public static UPPER_SHIFT: string;
    public static TEXT_ENCODATION: number;
    public static LATCH_TO_ANSIX12: string;
    public static C40_UNLATCH: string;
    public static LATCH_TO_TEXT: string;
    public static EDIFACT_ENCODATION: number;
    public static determineConsecutiveDigitCount(param0: CharSequence, param1: number): number;
    public static isDigit(param0: string): boolean;
    public static encodeHighLevel(param0: string): string;
    public static encodeHighLevel(param0: string, param1: SymbolShapeHint, param2: Dimension, param3: Dimension): string;
    public static illegalCharacter(param0: string): void;
    public static lookAheadTest(param0: CharSequence, param1: number, param2: number): number;
    public static isExtendedASCII(param0: string): boolean;
}
