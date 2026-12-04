import TabListener from '../../../android/app/ActionBar/TabListener';
import CharSequence from '../../../java/lang/CharSequence';
import View from '../../../android/view/View';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Drawable from '../../../android/graphics/drawable/Drawable';
export default class Tab {
    public static class: Class<Tab>;
    public static INVALID_POSITION: number;
    public constructor();
    public getIcon(): Drawable;
    public setText(param0: CharSequence): Tab;
    public setCustomView(param0: number): Tab;
    public setTabListener(param0: TabListener): Tab;
    public setContentDescription(param0: CharSequence): Tab;
    public setTag(param0: Object): Tab;
    public getCustomView(): View;
    public getTag(): Object;
    public setIcon(param0: number): Tab;
    public getText(): CharSequence;
    public setCustomView(param0: View): Tab;
    public setText(param0: number): Tab;
    public getContentDescription(): CharSequence;
    public setContentDescription(param0: number): Tab;
    public getPosition(): number;
    public select(): void;
    public setIcon(param0: Drawable): Tab;
}
