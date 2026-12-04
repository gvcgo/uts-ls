import SelectBuilderImpl from '../../../kotlinx/coroutines/selects/SelectBuilderImpl';
import Throwable from '../../../java/lang/Throwable';
import Continuation from '../../../kotlin/coroutines/Continuation';
import SelectBuilder from '../../../kotlinx/coroutines/selects/SelectBuilder';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import ArrayList from '../../../java/util/ArrayList';
import SelectClause2 from '../../../kotlinx/coroutines/selects/SelectClause2';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import SelectClause0 from '../../../kotlinx/coroutines/selects/SelectClause0';
import SelectClause1 from '../../../kotlinx/coroutines/selects/SelectClause1';
export default class UnbiasedSelectBuilderImpl<R> implements SelectBuilder {
    public static class: Class<UnbiasedSelectBuilderImpl<any>>;
    public constructor(param0: Continuation<any>);
    public getInstance(): SelectBuilderImpl<any>;
    public invoke(param0: SelectClause0, param1: Function1<any>): void;
    public initSelectResult(): Object | undefined;
    public invoke<P, Q>(param0: SelectClause2<any, any>, param1: Object, param2: Function2<any>): void;
    public invoke<P, Q>(param0: SelectClause2<any, any>, param1: Function2<any>): void;
    public invoke<Q>(param0: SelectClause1<any>, param1: Function2<any>): void;
    public onTimeout(param0: number, param1: Function1<any>): void;
    public handleBuilderException(param0: Throwable): void;
    public getClauses(): ArrayList<any>;
}
