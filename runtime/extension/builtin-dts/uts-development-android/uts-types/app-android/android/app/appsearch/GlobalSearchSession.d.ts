import Consumer from '../../../java/util/function/Consumer';
import Executor from '../../../java/util/concurrent/Executor';
import SearchResults from '../../../android/app/appsearch/SearchResults';
import Closeable from '../../../java/io/Closeable';
import ReportSystemUsageRequest from '../../../android/app/appsearch/ReportSystemUsageRequest';
import Class from '../../../java/lang/Class';
import SearchSpec from '../../../android/app/appsearch/SearchSpec';
export default class GlobalSearchSession implements Closeable {
    public static class: Class<GlobalSearchSession>;
    public close(): void;
    public reportSystemUsage(param0: ReportSystemUsageRequest, param1: Executor, param2: Consumer<any>): void;
    public search(param0: string, param1: SearchSpec): SearchResults;
}
