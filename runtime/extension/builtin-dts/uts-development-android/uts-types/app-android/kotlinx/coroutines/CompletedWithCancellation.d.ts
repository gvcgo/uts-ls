import Object from '../../java/lang/Object';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Class from '../../java/lang/Class';
export default class CompletedWithCancellation {
    public static class: Class<CompletedWithCancellation>;
    public result: Object;
    public onCancellation: Function1<any>;
    public constructor(param0: Object | undefined, param1: Function1<any>);
    public copy(param0: Object | undefined, param1: Function1<any>): CompletedWithCancellation;
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public component1(): Object | undefined;
    public component2(): Function1<any>;
    public hashCode(): number;
}
