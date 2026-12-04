import List from '../../../java/util/List';
import PageTransformer from '../../../androidx/viewpager2/widget/ViewPager2/PageTransformer';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default class CompositePageTransformer implements PageTransformer {
    public static class: Class<CompositePageTransformer>;
    public constructor();
    public addTransformer(param0: PageTransformer): void;
    public transformPage(param0: View, param1: number): void;
    public removeTransformer(param0: PageTransformer): void;
}
