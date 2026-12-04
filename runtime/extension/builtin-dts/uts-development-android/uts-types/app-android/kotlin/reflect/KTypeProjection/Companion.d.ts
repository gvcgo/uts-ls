import KType from '../../../kotlin/reflect/KType';
import DefaultConstructorMarker from '../../../kotlin/jvm/internal/DefaultConstructorMarker';
import KTypeProjection from '../../../kotlin/reflect/KTypeProjection';
import Class from '../../../java/lang/Class';
export default class Companion {
    public static class: Class<Companion>;
    public constructor(param0: DefaultConstructorMarker);
    public getSTAR(): KTypeProjection;
    public contravariant(param0: KType): KTypeProjection;
    public invariant(param0: KType): KTypeProjection;
    public covariant(param0: KType): KTypeProjection;
}
