import Function from '../../kotlin/Function';
import Class from '../../java/lang/Class';
import KCallable from '../../kotlin/reflect/KCallable';
import DefaultImpls from '../../kotlin/reflect/KFunction/DefaultImpls';
export default interface KFunction<R> extends KCallable, Function {
    static DefaultImpls: typeof DefaultImpls;
    isExternal(): boolean;
    isInline(): boolean;
    isInfix(): boolean;
    isOperator(): boolean;
    isSuspend(): boolean;
}
