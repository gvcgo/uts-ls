import AlertDialog from '../../../../android/app/AlertDialog';
import ViewHolder from '../../../../uts/sdk/modules/DCloudUniPrompt/ItemAdapter/ViewHolder';
import ShowActionSheetOptions from '../../../../uts/sdk/modules/DCloudUniPrompt/ShowActionSheetOptions';
import Adapter from '../../../../androidx/recyclerview/widget/RecyclerView/Adapter';
import ViewHolder from '../../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import Class from '../../../../java/lang/Class';
import ViewGroup from '../../../../android/view/ViewGroup';
export default class ItemAdapter extends Adapter {
    public static class: Class<ItemAdapter>;
    public constructor(param0: AlertDialog, param1: ShowActionSheetOptions);
    public onCreateViewHolder(param0: ViewGroup, param1: number): ViewHolder;
    public getHostStyle(): ShowActionSheetOptions;
    public onBindViewHolder(param0: ViewHolder, param1: number): void;
    public getMItemList(): io.dcloud.uts.UTSArray;
    public getHostDialog(): AlertDialog;
    public onCreateViewHolder(param0: ViewGroup, param1: number): ViewHolder;
    public setHostStyle(param0: ShowActionSheetOptions): void;
    public setHostDialog(param0: AlertDialog): void;
    public onBindViewHolder(param0: ViewHolder, param1: number): void;
    public setMItemList(param0: io.dcloud.uts.UTSArray): void;
    public getItemCount(): number;
    public getItemViewType(param0: number): number;
}
