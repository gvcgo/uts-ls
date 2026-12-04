import FrameLayout from '../../../android/widget/FrameLayout';
import Class from '../../../java/lang/Class';
import ViewHolder from '../../../androidx/recyclerview/widget/RecyclerView/ViewHolder';
import ViewGroup from '../../../android/view/ViewGroup';
export default class FragmentViewHolder extends ViewHolder {
    public static class: Class<FragmentViewHolder>;
    public getContainer(): FrameLayout;
    public static create(param0: ViewGroup): FragmentViewHolder;
}
