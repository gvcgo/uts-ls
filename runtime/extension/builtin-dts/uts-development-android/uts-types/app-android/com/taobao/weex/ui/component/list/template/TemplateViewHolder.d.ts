import ListBaseViewHolder from '../../../../../../../com/taobao/weex/ui/view/listview/adapter/ListBaseViewHolder';
import WXRecyclerTemplateList from '../../../../../../../com/taobao/weex/ui/component/list/template/WXRecyclerTemplateList';
import AsyncTask from '../../../../../../../android/os/AsyncTask';
import View from '../../../../../../../android/view/View';
import WXCell from '../../../../../../../com/taobao/weex/ui/component/list/WXCell';
import Object from '../../../../../../../java/lang/Object';
import Class from '../../../../../../../java/lang/Class';
export default class TemplateViewHolder extends ListBaseViewHolder {
    public static class: Class<TemplateViewHolder>;
    public data: Object;
    public asyncTask: AsyncTask<any, any, any>;
    public constructor(param0: WXRecyclerTemplateList, param1: WXCell, param2: number);
    public constructor(param0: WXRecyclerTemplateList, param1: View, param2: number);
    public getTemplateList(): WXRecyclerTemplateList;
    public getHolderPosition(): number;
    public getTemplate(): WXCell;
    public setHolderPosition(param0: number): void;
}
