import AccessibleObject from '../../../../../java/lang/reflect/AccessibleObject';
import Class from '../../../../../java/lang/Class';
import Object from '../../../../../java/lang/Object';
import Field from '../../../../../java/lang/reflect/Field';
import ReflectionAccessor from '../../../../../com/google/gson/internal/reflect/ReflectionAccessor';
export default class UnsafeReflectionAccessor extends ReflectionAccessor {
    public static class: Class<UnsafeReflectionAccessor>;
    public constructor();
    public makeAccessible(param0: AccessibleObject): void;
    public makeAccessibleWithUnsafe(param0: AccessibleObject): boolean;
}
