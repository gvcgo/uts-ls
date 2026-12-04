import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class JSONStringer {
    public static class: Class<JSONStringer>;
    public constructor();
    public toString(): string;
    public value(param0: boolean): JSONStringer;
    public array(): JSONStringer;
    public value(param0: number): JSONStringer;
    public object(): JSONStringer;
    public endObject(): JSONStringer;
    public value(param0: number): JSONStringer;
    public endArray(): JSONStringer;
    public value(param0: Object): JSONStringer;
    public key(param0: string): JSONStringer;
}
