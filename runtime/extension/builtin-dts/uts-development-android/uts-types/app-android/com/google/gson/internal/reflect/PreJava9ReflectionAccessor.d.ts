import AccessibleObject from '../../../../../java/lang/reflect/AccessibleObject';
import Class from '../../../../../java/lang/Class';
import ReflectionAccessor from '../../../../../com/google/gson/internal/reflect/ReflectionAccessor';
export default class PreJava9ReflectionAccessor extends ReflectionAccessor {
    public static class: Class<PreJava9ReflectionAccessor>;
    public constructor();
    public makeAccessible(param0: AccessibleObject): void;
}
