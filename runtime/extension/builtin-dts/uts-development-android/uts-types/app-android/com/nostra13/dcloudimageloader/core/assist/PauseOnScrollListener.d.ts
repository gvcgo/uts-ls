import ImageLoader from '../../../../../com/nostra13/dcloudimageloader/core/ImageLoader';
import AbsListView from '../../../../../android/widget/AbsListView';
import Class from '../../../../../java/lang/Class';
import OnScrollListener from '../../../../../android/widget/AbsListView/OnScrollListener';
export default class PauseOnScrollListener implements OnScrollListener {
    public static class: Class<PauseOnScrollListener>;
    public constructor(param0: ImageLoader, param1: boolean, param2: boolean, param3: OnScrollListener);
    public constructor(param0: ImageLoader, param1: boolean, param2: boolean);
    public onScrollStateChanged(param0: AbsListView, param1: number): void;
    public onScroll(param0: AbsListView, param1: number, param2: number, param3: number): void;
}
