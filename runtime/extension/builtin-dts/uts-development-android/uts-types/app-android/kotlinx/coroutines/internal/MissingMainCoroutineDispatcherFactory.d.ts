import List from '../../../java/util/List';
import MainCoroutineDispatcher from '../../../kotlinx/coroutines/MainCoroutineDispatcher';
import MainDispatcherFactory from '../../../kotlinx/coroutines/internal/MainDispatcherFactory';
import Class from '../../../java/lang/Class';
export default class MissingMainCoroutineDispatcherFactory implements MainDispatcherFactory {
    public static class: Class<MissingMainCoroutineDispatcherFactory>;
    public static INSTANCE: MissingMainCoroutineDispatcherFactory;
    public static createDispatcher(param0: List<any>): MainCoroutineDispatcher;
    public static hintOnError(): string;
    public static getLoadPriority(): number;
}
