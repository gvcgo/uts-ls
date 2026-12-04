import CustomRecyclerExtension from '../../../androidx/recyclerview/widget/CustomRecyclerExtension';
import RecycledViewPool from '../../../androidx/recyclerview/widget/RecyclerView/RecycledViewPool';
import View from '../../../android/view/View';
import ViewHolder from '../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import Class from '../../../java/lang/Class';
import IViewAboundListener from '../../../androidx/recyclerview/widget/IViewAboundListener';
export default class CustomRecyclerPool extends RecycledViewPool {
    public static class: Class<CustomRecyclerPool>;
    public constructor(param0: string, param1: string, param2: View, param3: CustomRecyclerExtension, param4: io.dcloud.uniapp.ui.view.list.NodePositionHelper);
    public putRecycledView(param0: ViewHolder): void;
    public setViewAboundListener(param0: IViewAboundListener | undefined): void;
    public getRecycledView(param0: number): ViewHolder | undefined;
}
