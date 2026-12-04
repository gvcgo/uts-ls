import ParameterizedType from '../../../../java/lang/reflect/ParameterizedType';
import Type from '../../../../java/lang/reflect/Type';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class ParameterizedTypeImpl implements ParameterizedType {
    public static class: Class<ParameterizedTypeImpl>;
    public constructor(param0: Type[], param1: Type, param2: Type);
    public equals(param0: Object): boolean;
    public getOwnerType(): Type;
    public getActualTypeArguments(): Type[];
    public getRawType(): Type;
    public hashCode(): number;
}
