import Type from '../../../../java/lang/reflect/Type';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class ParseContext {
    public static class: Class<ParseContext>;
    public object: Object;
    public parent: ParseContext;
    public fieldName: Object;
    public level: number;
    public type: Type;
    public constructor(param0: ParseContext, param1: Object, param2: Object);
    public toString(): string;
}
