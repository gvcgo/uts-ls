import Class from '../../../../../java/lang/Class';
import Method from '../../../../../java/lang/reflect/Method';
export default interface MethodLocator {
    findMethod(param0: string[]): Method;
}
