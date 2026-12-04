import List from '../../../java/util/List';
import DefaultImpls from '../../../kotlinx/coroutines/internal/MainDispatcherFactory/DefaultImpls';
import MainCoroutineDispatcher from '../../../kotlinx/coroutines/MainCoroutineDispatcher';
import Class from '../../../java/lang/Class';
export default interface MainDispatcherFactory {
    static DefaultImpls: typeof DefaultImpls;
    createDispatcher(param0: List<any>): MainCoroutineDispatcher;
    hintOnError(): string;
    getLoadPriority(): number;
}
