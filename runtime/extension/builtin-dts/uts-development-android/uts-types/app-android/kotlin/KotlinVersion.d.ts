import Companion from '../kotlin/KotlinVersion/Companion';
import Object from '../java/lang/Object';
import Class from '../java/lang/Class';
import Comparable from '../java/lang/Comparable';
export default class KotlinVersion implements Comparable {
    public static class: Class<KotlinVersion>;
    public static MAX_COMPONENT_VALUE: number;
    public static CURRENT: KotlinVersion;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor(param0: number, param1: number);
    public constructor(param0: number, param1: number, param2: number);
    public toString(): string;
    public getMajor(): number;
    public equals(param0: Object | undefined): boolean;
    public getMinor(): number;
    public getPatch(): number;
    public compareTo(param0: KotlinVersion): number;
    public isAtLeast(param0: number, param1: number): boolean;
    public isAtLeast(param0: number, param1: number, param2: number): boolean;
    public compareTo(param0: Object): number;
    public hashCode(): number;
}
