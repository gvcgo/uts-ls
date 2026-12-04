import Class from '../../../../../java/lang/Class';
import Interceptor from '../../../../../com/taobao/weex/utils/batch/Interceptor';
import Runnable from '../../../../../java/lang/Runnable';
export default interface BactchExecutor {
    post(param0: Runnable): void;
    setInterceptor(param0: Interceptor): void;
}
