import Type from '../../../java/lang/reflect/Type';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface InstanceCreator<T> {
    createInstance(param0: Type): Object;
}
