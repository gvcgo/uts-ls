import CharSequence from '../../../../../java/lang/CharSequence';
import Class from '../../../../../java/lang/Class';
export default class DefaultPlacement {
    public static class: Class<DefaultPlacement>;
    public constructor(param0: CharSequence, param1: number, param2: number);
    public getBits(): number[];
    public getNumrows(): number;
    public getBit(param0: number, param1: number): boolean;
    public place(): void;
    public getNumcols(): number;
    public setBit(param0: number, param1: number, param2: boolean): void;
    public hasBit(param0: number, param1: number): boolean;
}
