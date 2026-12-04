import WXSDKInstance from '../../../../../../com/taobao/weex/WXSDKInstance';
import WXListComponent from '../../../../../../com/taobao/weex/ui/component/list/WXListComponent';
import Class from '../../../../../../java/lang/Class';
import WXVContainer from '../../../../../../com/taobao/weex/ui/component/WXVContainer';
import BasicComponentData from '../../../../../../com/taobao/weex/ui/action/BasicComponentData';
export default class HorizontalListComponent extends WXListComponent {
    public static class: Class<HorizontalListComponent>;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: boolean, param3: BasicComponentData<any>);
    public getOrientation(): number;
}
