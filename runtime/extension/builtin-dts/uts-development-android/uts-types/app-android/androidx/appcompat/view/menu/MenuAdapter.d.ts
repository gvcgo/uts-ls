import MenuItemImpl from '../../../../androidx/appcompat/view/menu/MenuItemImpl';
import BaseAdapter from '../../../../android/widget/BaseAdapter';
import LayoutInflater from '../../../../android/view/LayoutInflater';
import MenuBuilder from '../../../../androidx/appcompat/view/menu/MenuBuilder';
import View from '../../../../android/view/View';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import ViewGroup from '../../../../android/view/ViewGroup';
export default class MenuAdapter extends BaseAdapter {
    public static class: Class<MenuAdapter>;
    public mAdapterMenu: MenuBuilder;
    public constructor(param0: MenuBuilder, param1: LayoutInflater, param2: boolean, param3: number);
    public getItem(param0: number): Object;
    public notifyDataSetChanged(): void;
    public getItem(param0: number): MenuItemImpl;
    public findExpandedIndex(): void;
    public getItemId(param0: number): number;
    public setForceShowIcon(param0: boolean): void;
    public getAdapterMenu(): MenuBuilder;
    public getForceShowIcon(): boolean;
    public getCount(): number;
    public getView(param0: number, param1: View, param2: ViewGroup): View;
}
