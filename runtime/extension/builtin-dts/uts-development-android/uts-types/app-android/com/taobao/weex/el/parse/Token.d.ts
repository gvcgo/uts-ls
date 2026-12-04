import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class Token {
    public static class: Class<Token>;
    public static TYPE_BLOCK: number;
    public static TYPE_DOUBLE: number;
    public static TYPE_IDENTIFIER: number;
    public static TYPE_INT: number;
    public static TYPE_ARRAY: number;
    public static TYPE_KEYWORD: number;
    public static TYPE_OPERATOR: number;
    public static TYPE_STRING: number;
    public constructor(param0: string, param1: number);
    public toString(): string;
    public execute(param0: Object): Object;
    public getToken(): string;
    public getType(): number;
}
