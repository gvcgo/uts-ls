import Class from '../../../../../java/lang/Class';
import Runnable from '../../../../../java/lang/Runnable';
export default interface Interceptor {
    take(param0: Runnable): boolean;
}
