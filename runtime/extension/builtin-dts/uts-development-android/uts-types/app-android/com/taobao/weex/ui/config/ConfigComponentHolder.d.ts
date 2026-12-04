import WXSDKInstance from '../../../../../com/taobao/weex/WXSDKInstance';
import IFComponentHolder from '../../../../../com/taobao/weex/ui/IFComponentHolder';
import WXVContainer from '../../../../../com/taobao/weex/ui/component/WXVContainer';
import BasicComponentData from '../../../../../com/taobao/weex/ui/action/BasicComponentData';
import Map from '../../../../../java/util/Map';
import Invoker from '../../../../../com/taobao/weex/bridge/Invoker';
import Class from '../../../../../java/lang/Class';
import JSONObject from '../../../../../com/alibaba/fastjson/JSONObject';
import ClassLoader from '../../../../../java/lang/ClassLoader';
import WXComponent from '../../../../../com/taobao/weex/ui/component/WXComponent';
export default class ConfigComponentHolder implements IFComponentHolder {
    public static class: Class<ConfigComponentHolder>;
    public static TAG: string;
    public constructor(param0: string, param1: boolean, param2: string, param3: string[]);
    public loadIfNonLazy(): void;
    public getMethodInvoker(param0: string): Invoker;
    public getType(): string;
    public getPropertyInvoker(param0: string): Invoker;
    public isAppendTree(): boolean;
    public createInstance(param0: WXSDKInstance, param1: WXVContainer<any>, param2: BasicComponentData<any>): WXComponent<any>;
    public getMethods(): string[];
    public static fromConfig(param0: JSONObject): ConfigComponentHolder;
}
