import Context from '../../../../android/content/Context';
import AttributeSet from '../../../../android/util/AttributeSet';
import MotionEvent from '../../../../android/view/MotionEvent';
import ViewPager from '../../../../androidx/viewpager/widget/ViewPager';
import Class from '../../../../java/lang/Class';
export default class HackyViewPager extends ViewPager {
    public static class: Class<HackyViewPager>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet);
    public onInterceptTouchEvent(param0: MotionEvent): boolean;
}
