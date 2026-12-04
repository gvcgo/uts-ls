import Object from '../../../../java/lang/Object';
import StringBuilder from '../../../../java/lang/StringBuilder';
import Class from '../../../../java/lang/Class';
export default class SerialContext {
    public static class: Class<SerialContext>;
    public object: Object;
    public parent: SerialContext;
    public fieldName: Object;
    public features: number;
    public constructor(param0: SerialContext, param1: Object, param2: Object, param3: number, param4: number);
    public getPath(): string;
    public toString(): string;
    public getFieldName(): Object;
    public getParent(): SerialContext;
    public getObject(): Object;
    protected toString(param0: StringBuilder): void;
}
