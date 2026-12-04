import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Property<T, V> {
    public static class: Class<Property<any, any>>;
    public constructor(param0: Class<any>, param1: string);
    public isReadOnly(): boolean;
    public set(param0: Object, param1: Object): void;
    public get(param0: Object): Object;
    public getName(): string;
    public getType(): Class<any>;
    public static of<T, V>(param0: Class<any>, param1: Class<any>, param2: string): Property<any, any>;
}
