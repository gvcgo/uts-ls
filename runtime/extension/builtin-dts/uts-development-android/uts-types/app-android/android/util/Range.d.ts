import Object from '../../java/lang/Object';
import Comparable from '../../java/lang/Comparable';
import Class from '../../java/lang/Class';
export default class Range<T> {
    public static class: Class<Range<any>>;
    public constructor(param0: Comparable<any>, param1: Comparable<any>);
    public toString(): string;
    public equals(param0: Object): boolean;
    public intersect(param0: Range<any>): Range<any>;
    public getUpper(): Comparable<any>;
    public clamp(param0: Comparable<any>): Comparable<any>;
    public intersect(param0: Comparable<any>, param1: Comparable<any>): Range<any>;
    public extend(param0: Comparable<any>, param1: Comparable<any>): Range<any>;
    public getLower(): Comparable<any>;
    public contains(param0: Range<any>): boolean;
    public extend(param0: Comparable<any>): Range<any>;
    public extend(param0: Range<any>): Range<any>;
    public contains(param0: Comparable<any>): boolean;
    public hashCode(): number;
    public static create<T>(param0: Comparable<any>, param1: Comparable<any>): Range<any>;
}
