import DefaultImpls from '../../../kotlinx/coroutines/selects/SelectBuilder/DefaultImpls';
import SelectClause2 from '../../../kotlinx/coroutines/selects/SelectClause2';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Function2 from '../../../kotlin/jvm/functions/Function2';
import SelectClause0 from '../../../kotlinx/coroutines/selects/SelectClause0';
import SelectClause1 from '../../../kotlinx/coroutines/selects/SelectClause1';
export default interface SelectBuilder<R> {
    static DefaultImpls: typeof DefaultImpls;
    onTimeout(param0: number, param1: Function1<any>): void;
    invoke(param0: SelectClause0, param1: Function1<any>): void;
    invoke<P, Q>(param0: SelectClause2<any, any>, param1: Object, param2: Function2<any>): void;
    invoke<P, Q>(param0: SelectClause2<any, any>, param1: Function2<any>): void;
    invoke<Q>(param0: SelectClause1<any>, param1: Function2<any>): void;
}
