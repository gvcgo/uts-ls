import VelocityTracker from '../../../android/view/VelocityTracker';
import ScrollEventAdapter from '../../../androidx/viewpager2/widget/ScrollEventAdapter';
import ViewPager2 from '../../../androidx/viewpager2/widget/ViewPager2';
import Class from '../../../java/lang/Class';
import RecyclerView from '../../../androidx/recyclerview/widget/RecyclerView';
export default class FakeDrag {
    public static class: Class<FakeDrag>;
    public constructor(param0: ViewPager2, param1: ScrollEventAdapter, param2: RecyclerView);
    public endFakeDrag(): boolean;
    public isFakeDragging(): boolean;
    public fakeDragBy(param0: number): boolean;
    public beginFakeDrag(): boolean;
}
