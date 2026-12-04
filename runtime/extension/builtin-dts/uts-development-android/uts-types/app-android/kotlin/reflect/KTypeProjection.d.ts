import KType from '../../kotlin/reflect/KType';
import { KVariance } from '../../kotlin/reflect/KVariance';
import WhenMappings from '../../kotlin/reflect/KTypeProjection/WhenMappings';
import Companion from '../../kotlin/reflect/KTypeProjection/Companion';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class KTypeProjection {
    public static class: Class<KTypeProjection>;
    public static star: KTypeProjection;
    public static Companion: Companion;
    static WhenMappings: typeof WhenMappings;
    static Companion: typeof Companion;
    public constructor(param0: KVariance | undefined, param1: KType | undefined);
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public component1(): KVariance | undefined;
    public getType(): KType | undefined;
    public component2(): KType | undefined;
    public copy(param0: KVariance | undefined, param1: KType | undefined): KTypeProjection;
    public getVariance(): KVariance | undefined;
    public hashCode(): number;
    public static covariant(param0: KType): KTypeProjection;
    public static contravariant(param0: KType): KTypeProjection;
    public static invariant(param0: KType): KTypeProjection;
}
