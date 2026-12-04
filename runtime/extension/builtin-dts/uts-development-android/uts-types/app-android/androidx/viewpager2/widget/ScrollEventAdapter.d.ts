import ScrollEventValues from '../../../androidx/viewpager2/widget/ScrollEventAdapter/ScrollEventValues';
import ViewPager2 from '../../../androidx/viewpager2/widget/ViewPager2';
import Class from '../../../java/lang/Class';
import RecyclerView from '../../../androidx/recyclerview/widget/RecyclerView';
import LinearLayoutManager from '../../../androidx/recyclerview/widget/LinearLayoutManager';
import OnScrollListener from '../../../androidx/recyclerview/widget/RecyclerView/OnScrollListener';
import OnPageChangeCallback from '../../../androidx/viewpager2/widget/ViewPager2/OnPageChangeCallback';
export default class ScrollEventAdapter extends OnScrollListener {
    public static class: Class<ScrollEventAdapter>;
    public constructor(param0: ViewPager2);
    public getRelativeScrollPosition(): number;
    public notifyProgrammaticScroll(param0: number, param1: boolean): void;
    public isFakeDragging(): boolean;
    public notifyBeginFakeDrag(): void;
    public onScrolled(param0: RecyclerView, param1: number, param2: number): void;
    public getScrollState(): number;
    public isDragging(): boolean;
    public notifyDataSetChangeHappened(): void;
    public setOnPageChangeCallback(param0: OnPageChangeCallback): void;
    public onScrollStateChanged(param0: RecyclerView, param1: number): void;
    public notifyEndFakeDrag(): void;
    public isIdle(): boolean;
}
