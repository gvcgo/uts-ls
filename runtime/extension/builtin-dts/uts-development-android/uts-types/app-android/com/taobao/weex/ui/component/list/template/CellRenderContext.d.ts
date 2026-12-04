import WXRecyclerTemplateList from '../../../../../../../com/taobao/weex/ui/component/list/template/WXRecyclerTemplateList';
import CellRenderState from '../../../../../../../com/taobao/weex/ui/component/list/template/CellRenderState';
import ArrayStack from '../../../../../../../com/taobao/weex/el/parse/ArrayStack';
import Map from '../../../../../../../java/util/Map';
import Class from '../../../../../../../java/lang/Class';
export default class CellRenderContext {
    public static class: Class<CellRenderContext>;
    public templateList: WXRecyclerTemplateList;
    public renderState: CellRenderState;
    public map: Map<any, any>;
    public position: number;
    public stack: ArrayStack<any>;
    public constructor();
    public getRenderState(): CellRenderState;
    public clear(): void;
}
