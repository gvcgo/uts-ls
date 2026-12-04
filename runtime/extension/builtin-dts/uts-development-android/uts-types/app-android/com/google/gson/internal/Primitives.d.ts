import Type from '../../../../java/lang/reflect/Type';
import Class from '../../../../java/lang/Class';
export default class Primitives {
    public static class: Class<Primitives>;
    public static unwrap<T>(param0: Class<any>): Class<any>;
    public static isWrapperType(param0: Type): boolean;
    public static isPrimitive(param0: Type): boolean;
    public static wrap<T>(param0: Class<any>): Class<any>;
}
