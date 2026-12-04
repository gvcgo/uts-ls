import Media from '../../../../../com/dmcbig/mediapicker/entity/Media';
import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
import ArrayList from '../../../../../java/util/ArrayList';
export default interface OnRecyclerViewItemClickListener {
    onItemClick(param0: View, param1: Media, param2: ArrayList<any>): void;
}
