import PrimitiveSpreadBuilder from '../../../kotlin/jvm/internal/PrimitiveSpreadBuilder';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class CharSpreadBuilder extends PrimitiveSpreadBuilder {
    public static class: Class<CharSpreadBuilder>;
    public constructor(param0: number);
    protected getSize(param0: string[]): number;
    public add(param0: string): void;
    public toArray(): string[];
    public getSize(param0: Object): number;
}
