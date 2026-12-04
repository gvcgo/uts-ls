import GenericArrayType from '../../../../java/lang/reflect/GenericArrayType';
import AssertionError from '../../../../java/lang/AssertionError';
import ParameterizedType from '../../../../java/lang/reflect/ParameterizedType';
import Type from '../../../../java/lang/reflect/Type';
import Map from '../../../../java/util/Map';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class TypeToken<T> {
    public static class: Class<TypeToken<any>>;
    public hashCode: number;
    public rawType: Class<any>;
    public type: Type;
    protected constructor();
    public constructor(param0: Type);
    public toString(): string;
    public equals(param0: Object): boolean;
    public isAssignableFrom(param0: Type): boolean;
    public isAssignableFrom(param0: TypeToken<any>): boolean;
    public getRawType(): Class<any>;
    public getType(): Type;
    public isAssignableFrom(param0: Class<any>): boolean;
    public hashCode(): number;
    public static getSuperclassTypeParameter(param0: Class<any>): Type;
    public static getArray(param0: Type): TypeToken<any>;
    public static get<T>(param0: Class<any>): TypeToken<any>;
    public static get(param0: Type): TypeToken<any>;
    public static getParameterized(param0: Type, param1: Type[]): TypeToken<any>;
}
