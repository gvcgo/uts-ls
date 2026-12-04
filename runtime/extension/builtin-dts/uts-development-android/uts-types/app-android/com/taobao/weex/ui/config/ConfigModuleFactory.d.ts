import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import ModuleFactory from '../../../../../com/taobao/weex/bridge/ModuleFactory';
import WXModule from '../../../../../com/taobao/weex/common/WXModule';
import Map from '../../../../../java/util/Map';
import Invoker from '../../../../../com/taobao/weex/bridge/Invoker';
import JSONObject from '../../../../../com/alibaba/fastjson/JSONObject';
import Class from '../../../../../java/lang/Class';
import ClassLoader from '../../../../../java/lang/ClassLoader';
export default class ConfigModuleFactory<T> implements ModuleFactory {
    public static class: Class<ConfigModuleFactory<any>>;
    public static TAG: string;
    public constructor(param0: string, param1: string, param2: string[]);
    public getMethodInvoker(param0: string): Invoker;
    public buildInstance(): WXModule;
    public getName(): string;
    public buildInstance(param0: WXSDKInstance): WXModule;
    public getMethods(): string[];
    public static fromConfig(param0: JSONObject): ConfigModuleFactory<any>;
}
