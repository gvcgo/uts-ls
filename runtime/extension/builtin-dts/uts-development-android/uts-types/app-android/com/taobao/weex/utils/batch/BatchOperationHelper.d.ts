import Class from '../../../../../java/lang/Class';
import BactchExecutor from '../../../../../com/taobao/weex/utils/batch/BactchExecutor';
import Interceptor from '../../../../../com/taobao/weex/utils/batch/Interceptor';
import Runnable from '../../../../../java/lang/Runnable';
import CopyOnWriteArrayList from '../../../../../java/util/concurrent/CopyOnWriteArrayList';
export default class BatchOperationHelper implements Interceptor {
    public static class: Class<BatchOperationHelper>;
    public constructor(param0: BactchExecutor);
    public take(param0: Runnable): boolean;
    public flush(): void;
}
