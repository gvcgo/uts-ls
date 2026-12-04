import Consumer from '../../../java/util/function/Consumer';
import SearchContext from '../../../android/app/appsearch/AppSearchManager/SearchContext';
import Executor from '../../../java/util/concurrent/Executor';
import Class from '../../../java/lang/Class';
export default class AppSearchManager {
    public static class: Class<AppSearchManager>;
    static SearchContext: typeof SearchContext;
    public constructor();
    public createSearchSession(param0: SearchContext, param1: Executor, param2: Consumer<any>): void;
    public createGlobalSearchSession(param0: Executor, param1: Consumer<any>): void;
}
