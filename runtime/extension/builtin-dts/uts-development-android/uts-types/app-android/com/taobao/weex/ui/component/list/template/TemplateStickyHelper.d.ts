import WXRecyclerTemplateList from '../../../../../../../com/taobao/weex/ui/component/list/template/WXRecyclerTemplateList';
import List from '../../../../../../../java/util/List';
import Class from '../../../../../../../java/lang/Class';
import ArrayMap from '../../../../../../../androidx/collection/ArrayMap';
export default class TemplateStickyHelper {
    public static class: Class<TemplateStickyHelper>;
    public constructor(param0: WXRecyclerTemplateList);
    public onBeforeScroll(param0: number, param1: number): void;
    public getStickyPositions(): List<any>;
    public getStickyTypes(): List<any>;
}
