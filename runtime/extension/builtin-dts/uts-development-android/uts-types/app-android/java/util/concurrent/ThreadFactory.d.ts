import Thread from '../../../java/lang/Thread';
import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
export default interface ThreadFactory {
    newThread(param0: Runnable): Thread;
}
