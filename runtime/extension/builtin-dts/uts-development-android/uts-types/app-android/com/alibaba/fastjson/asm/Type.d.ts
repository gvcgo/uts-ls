import Class from '../../../../java/lang/Class';
export default class Type {
    public static class: Class<Type>;
    protected sort: number;
    public static CHAR_TYPE: Type;
    public static SHORT_TYPE: Type;
    public static INT_TYPE: Type;
    public static LONG_TYPE: Type;
    public static DOUBLE_TYPE: Type;
    public static BOOLEAN_TYPE: Type;
    public static BYTE_TYPE: Type;
    public static FLOAT_TYPE: Type;
    public static VOID_TYPE: Type;
    public getInternalName(): string;
    public getDescriptor(): string;
    protected getClassName(): string;
    public static getType(param0: string): Type;
    public static getArgumentsAndReturnSizes(param0: string): number;
    public static getArgumentTypes(param0: string): Type[];
}
