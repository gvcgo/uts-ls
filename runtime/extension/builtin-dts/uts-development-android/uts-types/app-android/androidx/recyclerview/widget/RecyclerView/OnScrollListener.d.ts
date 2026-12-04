import Class from '../../../../java/lang/Class';
import RecyclerView from '../../../../androidx/recyclerview/widget/RecyclerView';
export default class OnScrollListener {
    public static class: Class<OnScrollListener>;
    public constructor();
    public onScrolled(param0: RecyclerView, param1: number, param2: number): void;
    public onScrollStateChanged(param0: RecyclerView, param1: number): void;
}
