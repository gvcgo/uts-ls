import Class from '../../../../../java/lang/Class';
import Object from '../../../../../java/lang/Object';
import Method from '../../../../../java/lang/reflect/Method';
export default class OptionalMethod<T> {
    public static class: Class<OptionalMethod<any>>;
    public constructor(param0: Class<any>, param1: string, param2: Class<any>[]);
    public invokeOptional(param0: Object, param1: Object[]): Object;
    public isSupported(param0: Object): boolean;
    public invokeOptionalWithoutCheckedException(param0: Object, param1: Object[]): Object;
    public invokeWithoutCheckedException(param0: Object, param1: Object[]): Object;
    public invoke(param0: Object, param1: Object[]): Object;
}
