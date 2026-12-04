import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class StructTimeval {
    public static class: Class<StructTimeval>;
    public tv_usec: number;
    public tv_sec: number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public toMillis(): number;
    public hashCode(): number;
    public static fromMillis(param0: number): StructTimeval;
}
