import Class from '../../../../../java/lang/Class';
export default class SequenceModel {
    public static class: Class<SequenceModel>;
    protected keepEnglishLetter: boolean;
    protected charToOrderMap: number[];
    protected precedenceMatrix: number[];
    protected charsetName: string;
    protected typicalPositiveRatio: number;
    public constructor(param0: number[], param1: number[], param2: number, param3: boolean, param4: string);
    public getPrecedence(param0: number): number;
    public getKeepEnglishLetter(): boolean;
    public getCharsetName(): string;
    public getOrder(param0: number): number;
    public getTypicalPositiveRatio(): number;
}
