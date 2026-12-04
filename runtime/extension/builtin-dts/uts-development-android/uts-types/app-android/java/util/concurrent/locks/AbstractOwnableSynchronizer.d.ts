import Thread from '../../../../java/lang/Thread';
import Class from '../../../../java/lang/Class';
import Serializable from '../../../../java/io/Serializable';
export default class AbstractOwnableSynchronizer implements Serializable {
    public static class: Class<AbstractOwnableSynchronizer>;
    protected constructor();
    protected setExclusiveOwnerThread(param0: Thread): void;
    protected getExclusiveOwnerThread(): Thread;
}
