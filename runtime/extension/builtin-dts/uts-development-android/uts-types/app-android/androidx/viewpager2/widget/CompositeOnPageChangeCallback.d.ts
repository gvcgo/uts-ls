import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
import ConcurrentModificationException from '../../../java/util/ConcurrentModificationException';
import OnPageChangeCallback from '../../../androidx/viewpager2/widget/ViewPager2/OnPageChangeCallback';
export default class CompositeOnPageChangeCallback extends OnPageChangeCallback {
    public static class: Class<CompositeOnPageChangeCallback>;
    public constructor(param0: number);
    public removeOnPageChangeCallback(param0: OnPageChangeCallback): void;
    public addOnPageChangeCallback(param0: OnPageChangeCallback): void;
    public onPageSelected(param0: number): void;
    public onPageScrolled(param0: number, param1: number, param2: number): void;
    public onPageScrollStateChanged(param0: number): void;
}
