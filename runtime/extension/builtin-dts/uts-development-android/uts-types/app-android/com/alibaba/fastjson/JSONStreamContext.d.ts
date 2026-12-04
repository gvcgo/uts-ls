import Class from '../../../java/lang/Class';
export default class JSONStreamContext {
    public static class: Class<JSONStreamContext>;
    protected parent: JSONStreamContext;
    protected state: number;
    public static StartArray: number;
    public static StartObject: number;
    public static PropertyKey: number;
    public static PropertyValue: number;
    public static ArrayValue: number;
    public constructor(param0: JSONStreamContext, param1: number);
}
