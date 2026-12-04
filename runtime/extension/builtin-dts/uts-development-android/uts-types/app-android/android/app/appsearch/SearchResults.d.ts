import Consumer from '../../../java/util/function/Consumer';
import Executor from '../../../java/util/concurrent/Executor';
import Closeable from '../../../java/io/Closeable';
import Class from '../../../java/lang/Class';
export default class SearchResults implements Closeable {
    public static class: Class<SearchResults>;
    public constructor();
    public getNextPage(param0: Executor, param1: Consumer<any>): void;
    public close(): void;
}
