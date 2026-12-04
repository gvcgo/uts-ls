import Class from '../../../../../java/lang/Class';
export default class Codeword {
    public static class: Class<Codeword>;
    public constructor(param0: number, param1: number, param2: number, param3: number);
    public getValue(): number;
    public toString(): string;
    public getWidth(): number;
    public getRowNumber(): number;
    public setRowNumber(param0: number): void;
    public setRowNumberAsRowIndicatorColumn(): void;
    public hasValidRowNumber(): boolean;
    public isValidRowNumber(param0: number): boolean;
    public getEndX(): number;
    public getBucket(): number;
    public getStartX(): number;
}
