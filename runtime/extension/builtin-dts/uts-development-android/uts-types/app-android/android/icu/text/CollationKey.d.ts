import BoundMode from '../../../android/icu/text/CollationKey/BoundMode';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Comparable from '../../../java/lang/Comparable';
export default class CollationKey implements Comparable {
    public static class: Class<CollationKey>;
    static BoundMode: typeof BoundMode;
    public constructor(param0: string, param1: number[]);
    public equals(param0: CollationKey): boolean;
    public equals(param0: Object): boolean;
    public getSourceString(): string;
    public toByteArray(): number[];
    public compareTo(param0: CollationKey): number;
    public compareTo(param0: Object): number;
    public merge(param0: CollationKey): CollationKey;
    public getBound(param0: number, param1: number): CollationKey;
    public hashCode(): number;
}
