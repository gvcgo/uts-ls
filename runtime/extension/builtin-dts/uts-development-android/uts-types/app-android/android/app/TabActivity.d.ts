import Bundle from '../../android/os/Bundle';
import CharSequence from '../../java/lang/CharSequence';
import PersistableBundle from '../../android/os/PersistableBundle';
import TabHost from '../../android/widget/TabHost';
import TabWidget from '../../android/widget/TabWidget';
import Class from '../../java/lang/Class';
import ActivityGroup from '../../android/app/ActivityGroup';
import Activity from '../../android/app/Activity';
export default class TabActivity extends ActivityGroup {
    public static class: Class<TabActivity>;
    public constructor();
    protected onRestoreInstanceState(param0: Bundle): void;
    protected onChildTitleChanged(param0: Activity, param1: CharSequence): void;
    protected onPostCreate(param0: Bundle): void;
    public onContentChanged(): void;
    public onPostCreate(param0: Bundle, param1: PersistableBundle): void;
    public getTabHost(): TabHost;
    public onSaveInstanceState(param0: Bundle, param1: PersistableBundle): void;
    public setDefaultTab(param0: string): void;
    public setDefaultTab(param0: number): void;
    public onRestoreInstanceState(param0: Bundle, param1: PersistableBundle): void;
    public getTabWidget(): TabWidget;
    protected onSaveInstanceState(param0: Bundle): void;
}
