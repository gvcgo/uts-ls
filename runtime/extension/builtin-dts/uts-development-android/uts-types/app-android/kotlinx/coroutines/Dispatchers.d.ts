import MainCoroutineDispatcher from '../../kotlinx/coroutines/MainCoroutineDispatcher';
import Class from '../../java/lang/Class';
import CoroutineDispatcher from '../../kotlinx/coroutines/CoroutineDispatcher';
export default class Dispatchers {
    public static class: Class<Dispatchers>;
    public static INSTANCE: Dispatchers;
    public static getUnconfined(): CoroutineDispatcher;
    public static getDefault(): CoroutineDispatcher;
    public static getIO(): CoroutineDispatcher;
    public static shutdown(): void;
    public static getMain(): MainCoroutineDispatcher;
}
