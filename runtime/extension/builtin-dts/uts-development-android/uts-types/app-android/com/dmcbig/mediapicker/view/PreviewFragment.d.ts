import Context from '../../../../android/content/Context';
import Bundle from '../../../../android/os/Bundle';
import LayoutInflater from '../../../../android/view/LayoutInflater';
import ImageView from '../../../../android/widget/ImageView';
import Intent from '../../../../android/content/Intent';
import ViewGroup from '../../../../android/view/ViewGroup';
import Media from '../../../../com/dmcbig/mediapicker/entity/Media';
import Fragment from '../../../../androidx/fragment/app/Fragment';
import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
import PhotoView from '../../../../com/dcloud/android/widget/photoview/PhotoView';
export default class PreviewFragment extends Fragment {
    public static class: Class<PreviewFragment>;
    public play_view: ImageView;
    public constructor();
    public onCreate(param0: Bundle): void;
    public onDestroyView(): void;
    public setPlayView(param0: Media): void;
    public onCreateView(param0: LayoutInflater, param1: ViewGroup, param2: Bundle): View;
    public onViewCreated(param0: View, param1: Bundle): void;
    public static newInstance(param0: Media, param1: string): PreviewFragment;
}
