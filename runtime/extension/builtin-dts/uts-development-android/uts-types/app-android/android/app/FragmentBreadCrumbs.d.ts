import Context from '../../android/content/Context';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import OnBreadCrumbClickListener from '../../android/app/FragmentBreadCrumbs/OnBreadCrumbClickListener';
import OnBackStackChangedListener from '../../android/app/FragmentManager/OnBackStackChangedListener';
import Class from '../../java/lang/Class';
import Activity from '../../android/app/Activity';
import ViewGroup from '../../android/view/ViewGroup';
import OnClickListener from '../../android/view/View/OnClickListener';
export default class FragmentBreadCrumbs extends ViewGroup implements OnBackStackChangedListener {
    public static class: Class<FragmentBreadCrumbs>;
    static OnBreadCrumbClickListener: typeof OnBreadCrumbClickListener;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    protected onLayout(param0: boolean, param1: number, param2: number, param3: number, param4: number): void;
    protected onMeasure(param0: number, param1: number): void;
    public setOnBreadCrumbClickListener(param0: OnBreadCrumbClickListener): void;
    public setActivity(param0: Activity): void;
    public setMaxVisible(param0: number): void;
    public setParentTitle(param0: CharSequence, param1: CharSequence, param2: OnClickListener): void;
    public setTitle(param0: CharSequence, param1: CharSequence): void;
    public onBackStackChanged(): void;
}
