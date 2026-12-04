import PrimitiveSpreadBuilder from '../../../kotlin/jvm/internal/PrimitiveSpreadBuilder';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class DoubleSpreadBuilder extends PrimitiveSpreadBuilder {
    public static class: Class<DoubleSpreadBuilder>;
    public constructor(param0: number);
    public add(param0: number): void;
    protected getSize(param0: number[]): number;
    public toArray(): number[];
    public getSize(param0: Object): number;
}
