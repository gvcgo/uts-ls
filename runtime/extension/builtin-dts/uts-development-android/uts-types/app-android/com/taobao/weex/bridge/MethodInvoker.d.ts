import Type from '../../../../java/lang/reflect/Type';
import Invoker from '../../../../com/taobao/weex/bridge/Invoker';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Method from '../../../../java/lang/reflect/Method';
export default class MethodInvoker implements Invoker {
    public static class: Class<MethodInvoker>;
    public mRunOnUIThread: boolean;
    public mParam: Type[];
    public mMethod: Method;
    public constructor(param0: Method, param1: boolean);
    public constructor(param0: Method);
    public toString(): string;
    public getParameterTypes(): Type[];
    public isRunOnUIThread(): boolean;
    public invoke(param0: Object, param1: Object[]): Object;
}
