import Context from '../../../android/content/Context';
import FragmentManager from '../../../androidx/fragment/app/FragmentManager';
import Parcelable from '../../../android/os/Parcelable';
import Bundle from '../../../android/os/Bundle';
import OnTabChangeListener from '../../../android/widget/TabHost/OnTabChangeListener';
import FrameLayout from '../../../android/widget/FrameLayout';
import TabHost from '../../../android/widget/TabHost';
import TabSpec from '../../../android/widget/TabHost/TabSpec';
import FragmentTransaction from '../../../androidx/fragment/app/FragmentTransaction';
import TabInfo from '../../../androidx/fragment/app/FragmentTabHost/TabInfo';
import ArrayList from '../../../java/util/ArrayList';
import AttributeSet from '../../../android/util/AttributeSet';
import Class from '../../../java/lang/Class';
export default class FragmentTabHost extends TabHost implements OnTabChangeListener {
    public static class: Class<FragmentTabHost>;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    protected onSaveInstanceState(): Parcelable;
    protected onRestoreInstanceState(param0: Parcelable): void;
    public addTab(param0: TabSpec, param1: Class<any>, param2: Bundle): void;
    public onTabChanged(param0: string): void;
    protected onAttachedToWindow(): void;
    public setup(param0: Context, param1: FragmentManager, param2: number): void;
    protected onDetachedFromWindow(): void;
    public setup(): void;
    public setup(param0: Context, param1: FragmentManager): void;
    public setOnTabChangedListener(param0: OnTabChangeListener): void;
}
