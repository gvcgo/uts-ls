import Type from '../../../../java/lang/reflect/Type';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default interface Invoker {
    getParameterTypes(): Type[];
    isRunOnUIThread(): boolean;
    invoke(param0: Object, param1: Object[]): Object;
}
