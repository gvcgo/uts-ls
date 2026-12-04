import Class from '../../../java/lang/Class';
export default interface Replaceable {
    charAt(param0: number): string;
    getChars(param0: number, param1: number, param2: string[], param3: number): void;
    char32At(param0: number): number;
    replace(param0: number, param1: number, param2: string[], param3: number, param4: number): void;
    hasMetaData(): boolean;
    replace(param0: number, param1: number, param2: string): void;
    length(): number;
    copy(param0: number, param1: number, param2: number): void;
}
