import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class PrimitiveSpreadBuilder<T> {
    public static class: Class<PrimitiveSpreadBuilder<any>>;
    public constructor(param0: number);
    public addSpread(param0: Object): void;
    protected size(): number;
    protected toArray(param0: Object, param1: Object): Object;
    protected getPosition(): number;
    protected getSize(param0: Object): number;
    protected setPosition(param0: number): void;
}
