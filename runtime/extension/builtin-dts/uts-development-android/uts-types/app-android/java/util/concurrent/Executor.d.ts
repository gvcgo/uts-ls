import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
export default interface Executor {
    execute(param0: Runnable): void;
}
