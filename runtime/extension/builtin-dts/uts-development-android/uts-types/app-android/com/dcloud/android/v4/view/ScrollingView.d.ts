import Class from '../../../../../java/lang/Class';
export default interface ScrollingView {
    computeHorizontalScrollExtent(): number;
    computeVerticalScrollRange(): number;
    computeVerticalScrollExtent(): number;
    computeVerticalScrollOffset(): number;
    computeHorizontalScrollRange(): number;
    computeHorizontalScrollOffset(): number;
}
