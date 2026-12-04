import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import IntRange from '../../kotlin/ranges/IntRange';
export default class MatchGroup {
    public static class: Class<MatchGroup>;
    public constructor(param0: string, param1: IntRange);
    public toString(): string;
    public getValue(): string;
    public equals(param0: Object | undefined): boolean;
    public component1(): string;
    public getRange(): IntRange;
    public copy(param0: string, param1: IntRange): MatchGroup;
    public component2(): IntRange;
    public hashCode(): number;
}
