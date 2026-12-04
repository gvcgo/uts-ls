import ModuleFactory from '../../../../com/taobao/weex/bridge/ModuleFactory';
import WXModule from '../../../../com/taobao/weex/common/WXModule';
import Map from '../../../../java/util/Map';
import Invoker from '../../../../com/taobao/weex/bridge/Invoker';
import Class from '../../../../java/lang/Class';
export default class TypeModuleFactory<T> implements ModuleFactory {
    public static class: Class<TypeModuleFactory<any>>;
    public mClazz: Class<any>;
    public mMethodMap: Map<any, any>;
    public static TAG: string;
    public constructor(param0: Class<any>);
    public buildInstance(): WXModule;
    public getMethodInvoker(param0: string): Invoker;
    public getMethods(): string[];
}
