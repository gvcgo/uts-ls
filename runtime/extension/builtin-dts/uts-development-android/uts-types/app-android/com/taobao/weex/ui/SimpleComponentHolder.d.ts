import WXSDKInstance from '../../../../com/taobao/weex/WXSDKInstance';
import ComponentCreator from '../../../../com/taobao/weex/ui/ComponentCreator';
import Pair from '../../../../android/util/Pair';
import IFComponentHolder from '../../../../com/taobao/weex/ui/IFComponentHolder';
import WXVContainer from '../../../../com/taobao/weex/ui/component/WXVContainer';
import ClazzComponentCreator from '../../../../com/taobao/weex/ui/SimpleComponentHolder/ClazzComponentCreator';
import BasicComponentData from '../../../../com/taobao/weex/ui/action/BasicComponentData';
import Map from '../../../../java/util/Map';
import Invoker from '../../../../com/taobao/weex/bridge/Invoker';
import Class from '../../../../java/lang/Class';
import WXComponent from '../../../../com/taobao/weex/ui/component/WXComponent';
export default class SimpleComponentHolder implements IFComponentHolder {
    public static class: Class<SimpleComponentHolder>;
    public static TAG: string;
    static ClazzComponentCreator: typeof ClazzComponentCreator;
    public constructor(param0: Class<any>, param1: ComponentCreator);
    public constructor(param0: Class<any>);
    public loadIfNonLazy(): void;
    public getMethodInvoker(param0: string): Invoker;
    public getPropertyInvoker(param0: string): Invoker;
    public createInstance(param0: WXSDKInstance, param1: WXVContainer<any>, param2: BasicComponentData<any>): WXComponent<any>;
    public getMethods(): string[];
    public static getMethods(param0: Class<any>): Pair<any, any>;
}
