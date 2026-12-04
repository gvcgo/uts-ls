import Context from '../../../../android/content/Context';
import BaseAdapter from '../../../../android/widget/BaseAdapter';
import LayoutInflater from '../../../../android/view/LayoutInflater';
import Folder from '../../../../com/dmcbig/mediapicker/entity/Folder';
import View from '../../../../android/view/View';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import ViewGroup from '../../../../android/view/ViewGroup';
import ArrayList from '../../../../java/util/ArrayList';
export default class FolderAdapter extends BaseAdapter {
    public static class: Class<FolderAdapter>;
    public lastSelected: number;
    public folders: ArrayList<any>;
    public constructor(param0: ArrayList<any>, param1: Context);
    public getItem(param0: number): Object;
    public getItem(param0: number): Folder;
    public getItemId(param0: number): number;
    public updateAdapter(param0: ArrayList<any>): void;
    public getSelectMedias(): ArrayList<any>;
    public getCount(): number;
    public getView(param0: number, param1: View, param2: ViewGroup): View;
    public setSelectIndex(param0: number): void;
}
