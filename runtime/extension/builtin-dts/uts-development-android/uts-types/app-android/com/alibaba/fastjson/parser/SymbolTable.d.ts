import Class from '../../../../java/lang/Class';
export default class SymbolTable {
    public static class: Class<SymbolTable>;
    public constructor(param0: number);
    public addSymbol(param0: string, param1: number, param2: number, param3: number, param4: boolean): string;
    public addSymbol(param0: string[], param1: number, param2: number): string;
    public addSymbol(param0: string, param1: number, param2: number, param3: number): string;
    public addSymbol(param0: string[], param1: number, param2: number, param3: number): string;
    public static hash(param0: string[], param1: number, param2: number): number;
}
