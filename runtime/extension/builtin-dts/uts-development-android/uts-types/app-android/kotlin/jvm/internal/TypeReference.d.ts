import WhenMappings from '../../../kotlin/jvm/internal/TypeReference/WhenMappings';
import KTypeProjection from '../../../kotlin/reflect/KTypeProjection';
import Companion from '../../../kotlin/jvm/internal/TypeReference/Companion';
import KClassifier from '../../../kotlin/reflect/KClassifier';
import KType from '../../../kotlin/reflect/KType';
import List from '../../../java/util/List';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class TypeReference implements KType {
    public static class: Class<TypeReference>;
    public static IS_NOTHING_TYPE: number;
    public static IS_MUTABLE_COLLECTION_TYPE: number;
    public static Companion: Companion;
    public static IS_MARKED_NULLABLE: number;
    static WhenMappings: typeof WhenMappings;
    static Companion: typeof Companion;
    public constructor(param0: KClassifier, param1: List<any>, param2: boolean);
    public constructor(param0: KClassifier, param1: List<any>, param2: KType | undefined, param3: number);
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public isMarkedNullable(): boolean;
    public getArguments(): List<any>;
    public getClassifier(): KClassifier;
    public getAnnotations(): List<any>;
    public hashCode(): number;
}
