import MarginLayoutParams from '../../../android/view/ViewGroup/MarginLayoutParams';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import LinearLayoutManager from '../../../androidx/recyclerview/widget/LinearLayoutManager';
export default class AnimateLayoutChangeDetector {
    public static class: Class<AnimateLayoutChangeDetector>;
    public constructor(param0: LinearLayoutManager);
    public mayHaveInterferingAnimations(): boolean;
}
