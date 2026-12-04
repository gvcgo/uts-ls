import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Comparable from '../../java/lang/Comparable';
export default class StructTimespec implements Comparable {
    public static class: Class<StructTimespec>;
    public tv_sec: number;
    public tv_nsec: number;
    public constructor(param0: number, param1: number);
    public compareTo(param0: StructTimespec): number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public compareTo(param0: Object): number;
    public hashCode(): number;
}
