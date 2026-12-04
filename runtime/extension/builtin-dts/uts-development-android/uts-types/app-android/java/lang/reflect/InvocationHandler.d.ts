import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Method from '../../../java/lang/reflect/Method';
export default interface InvocationHandler {
    invoke(param0: Object, param1: Method, param2: Object[]): Object;
}
