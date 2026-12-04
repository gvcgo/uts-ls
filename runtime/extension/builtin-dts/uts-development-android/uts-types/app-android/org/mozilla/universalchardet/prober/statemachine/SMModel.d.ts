import PkgInt from '../../../../../org/mozilla/universalchardet/prober/statemachine/PkgInt';
import Class from '../../../../../java/lang/Class';
export default class SMModel {
    public static class: Class<SMModel>;
    protected stateTable: PkgInt;
    protected name: string;
    protected classFactor: number;
    protected charLenTable: number[];
    protected classTable: PkgInt;
    public static ERROR: number;
    public static START: number;
    public static ITSME: number;
    public constructor(param0: PkgInt, param1: number, param2: PkgInt, param3: number[], param4: string);
    public getName(): string;
    public getCharLen(param0: number): number;
    public getClass(param0: number): number;
    public getNextState(param0: number, param1: number): number;
}
