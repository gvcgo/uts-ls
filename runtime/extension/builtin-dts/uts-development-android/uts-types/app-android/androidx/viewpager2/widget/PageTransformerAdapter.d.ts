import PageTransformer from '../../../androidx/viewpager2/widget/ViewPager2/PageTransformer';
import Class from '../../../java/lang/Class';
import LinearLayoutManager from '../../../androidx/recyclerview/widget/LinearLayoutManager';
import OnPageChangeCallback from '../../../androidx/viewpager2/widget/ViewPager2/OnPageChangeCallback';
export default class PageTransformerAdapter extends OnPageChangeCallback {
    public static class: Class<PageTransformerAdapter>;
    public constructor(param0: LinearLayoutManager);
    public setPageTransformer(param0: PageTransformer): void;
    public getPageTransformer(): PageTransformer;
    public onPageSelected(param0: number): void;
    public onPageScrolled(param0: number, param1: number, param2: number): void;
    public onPageScrollStateChanged(param0: number): void;
}
