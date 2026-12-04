import Token from '../../../../../com/dcloud/zxing2/aztec/encoder/Token';
import BitArray from '../../../../../com/dcloud/zxing2/common/BitArray';
import Class from '../../../../../java/lang/Class';
export default class State {
    public static class: Class<State>;
    public static INITIAL_STATE: State;
    public toString(): string;
    public getMode(): number;
    public getBitCount(): number;
    public shiftAndAppend(param0: number, param1: number): State;
    public getBinaryShiftByteCount(): number;
    public addBinaryShiftChar(param0: number): State;
    public getToken(): Token;
    public latchAndAppend(param0: number, param1: number): State;
    public isBetterThanOrEqualTo(param0: State): boolean;
    public toBitArray(param0: number[]): BitArray;
    public endBinaryShift(param0: number): State;
}
