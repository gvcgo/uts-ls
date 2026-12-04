import Map from '../../../../../../java/util/Map';
import WXCell from '../../../../../../com/taobao/weex/ui/component/list/WXCell';
import Class from '../../../../../../java/lang/Class';
import ViewGroup from '../../../../../../android/view/ViewGroup';
export default class StickyHeaderHelper {
    public static class: Class<StickyHeaderHelper>;
    public constructor(param0: ViewGroup);
    public notifyStickyShow(param0: WXCell): void;
    public clearStickyHeaders(): void;
    public updateStickyView(param0: number): void;
    public notifyStickyRemove(param0: WXCell): void;
}
