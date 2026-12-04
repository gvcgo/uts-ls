import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Comparable from '../../java/lang/Comparable';
export default class CollationKey implements Comparable {
    public static class: Class<CollationKey>;
    protected constructor(param0: string);
    public getSourceString(): string;
    public toByteArray(): number[];
    public compareTo(param0: Object): number;
    public compareTo(param0: CollationKey): number;
}
