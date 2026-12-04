import PagerAdapter from '../../../../androidx/viewpager/widget/PagerAdapter';
import ViewPager from '../../../../androidx/viewpager/widget/ViewPager';
import Class from '../../../../java/lang/Class';
export default interface OnAdapterChangeListener {
    onAdapterChanged(param0: ViewPager, param1: PagerAdapter, param2: PagerAdapter): void;
}
