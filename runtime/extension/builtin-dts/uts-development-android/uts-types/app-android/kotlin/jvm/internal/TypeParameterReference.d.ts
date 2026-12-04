import List from '../../../java/util/List';
import { KVariance } from '../../../kotlin/reflect/KVariance';
import KTypeParameter from '../../../kotlin/reflect/KTypeParameter';
import Object from '../../../java/lang/Object';
import Companion from '../../../kotlin/jvm/internal/TypeParameterReference/Companion';
import Class from '../../../java/lang/Class';
export default class TypeParameterReference implements KTypeParameter {
    public static class: Class<TypeParameterReference>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor(param0: Object | undefined, param1: string, param2: KVariance, param3: boolean);
    public getUpperBounds(): List<any>;
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public getName(): string;
    public setUpperBounds(param0: List<any>): void;
    public isReified(): boolean;
    public getVariance(): KVariance;
    public hashCode(): number;
}
