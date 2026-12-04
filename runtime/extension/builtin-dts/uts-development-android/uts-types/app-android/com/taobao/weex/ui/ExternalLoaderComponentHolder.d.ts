import WXSDKInstance from '../../../../com/taobao/weex/WXSDKInstance';
import IFComponentHolder from '../../../../com/taobao/weex/ui/IFComponentHolder';
import IExternalComponentGetter from '../../../../com/taobao/weex/ui/IExternalComponentGetter';
import WXVContainer from '../../../../com/taobao/weex/ui/component/WXVContainer';
import BasicComponentData from '../../../../com/taobao/weex/ui/action/BasicComponentData';
import Map from '../../../../java/util/Map';
import Invoker from '../../../../com/taobao/weex/bridge/Invoker';
import Class from '../../../../java/lang/Class';
import WXComponent from '../../../../com/taobao/weex/ui/component/WXComponent';
export default class ExternalLoaderComponentHolder implements IFComponentHolder {
    public static class: Class<ExternalLoaderComponentHolder>;
    public static TAG: string;
    public constructor(param0: string, param1: IExternalComponentGetter);
    public loadIfNonLazy(): void;
    public getMethodInvoker(param0: string): Invoker;
    public getPropertyInvoker(param0: string): Invoker;
    public createInstance(param0: WXSDKInstance, param1: WXVContainer<any>, param2: BasicComponentData<any>): WXComponent<any>;
    public getMethods(): string[];
}
