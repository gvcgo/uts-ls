import Type from '../../../../java/lang/reflect/Type';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Field from '../../../../java/lang/reflect/Field';
export default class WXReflectionUtils {
    public static class: Class<WXReflectionUtils>;
    public constructor();
    public static setValue(param0: Object, param1: string, param2: Object): void;
    public static getDeclaredField(param0: Object, param1: string): Field;
    public static parseArgument(param0: Type, param1: Object): Object;
    public static setProperty(param0: Object, param1: Field, param2: Object): void;
}
