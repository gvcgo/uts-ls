import Context from '../../../../../../android/content/Context';
import WXSDKInstance from '../../../../../../com/taobao/weex/WXSDKInstance';
import SimpleRecyclerView from '../../../../../../com/taobao/weex/ui/component/list/SimpleRecyclerView';
import BasicListComponent from '../../../../../../com/taobao/weex/ui/component/list/BasicListComponent';
import Class from '../../../../../../java/lang/Class';
import WXVContainer from '../../../../../../com/taobao/weex/ui/component/WXVContainer';
import ViewGroup from '../../../../../../android/view/ViewGroup';
import BasicComponentData from '../../../../../../com/taobao/weex/ui/action/BasicComponentData';
export default class SimpleListComponent extends BasicListComponent {
    public static class: Class<SimpleListComponent>;
    public constructor(param0: WXSDKInstance, param1: WXVContainer<any>, param2: BasicComponentData<any>);
    protected generateListView(param0: Context, param1: number): ViewGroup;
    protected generateListView(param0: Context, param1: number): SimpleRecyclerView;
}
