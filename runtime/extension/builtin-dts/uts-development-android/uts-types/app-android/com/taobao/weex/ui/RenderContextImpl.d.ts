import List from '../../../../java/util/List';
import WXSDKInstance from '../../../../com/taobao/weex/WXSDKInstance';
import Map from '../../../../java/util/Map';
import RenderContext from '../../../../com/taobao/weex/dom/RenderContext';
import Class from '../../../../java/lang/Class';
import WXComponent from '../../../../com/taobao/weex/ui/component/WXComponent';
export default class RenderContextImpl implements RenderContext {
    public static class: Class<RenderContextImpl>;
    public constructor(param0: WXSDKInstance);
    public setAllScrollerScrollable(param0: boolean, param1: string): void;
    public registerComponent(param0: string, param1: WXComponent<any>): void;
    public destroy(): void;
    public getWXSDKInstance(): WXSDKInstance;
    public getComponentById(param0: string): WXComponent<any>;
    public getInstance(): WXSDKInstance;
    public getComponent(param0: string): WXComponent<any>;
    public getComponentCount(): number;
    public unregisterComponent(param0: string): WXComponent<any>;
}
