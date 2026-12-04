import PrimitiveSpreadBuilder from '../../../kotlin/jvm/internal/PrimitiveSpreadBuilder';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class BooleanSpreadBuilder extends PrimitiveSpreadBuilder {
    public static class: Class<BooleanSpreadBuilder>;
    public constructor(param0: number);
    public add(param0: boolean): void;
    protected getSize(param0: boolean[]): number;
    public toArray(): boolean[];
    public getSize(param0: Object): number;
}
