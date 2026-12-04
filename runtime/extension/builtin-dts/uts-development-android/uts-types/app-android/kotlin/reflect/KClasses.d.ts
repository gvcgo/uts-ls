import KClass from '../../kotlin/reflect/KClass';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class KClasses {
    public static class: Class<KClasses>;
    public static safeCast<T>(param0: KClass<any>, param1: Object | undefined): Object | undefined;
    public static cast<T>(param0: KClass<any>, param1: Object | undefined): Object;
}
