import Class from '../../../../../java/lang/Class';
export default class FontFileResourceEntry {
    public static class: Class<FontFileResourceEntry>;
    public constructor(param0: string, param1: number, param2: boolean, param3: string, param4: number, param5: number);
    public getResourceId(): number;
    public getVariationSettings(): string;
    public isItalic(): boolean;
    public getTtcIndex(): number;
    public getWeight(): number;
    public getFileName(): string;
}
