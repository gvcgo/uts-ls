import CellRenderState from '../../../../../../../com/taobao/weex/ui/component/list/template/CellRenderState';
import Integer from '../../../../../../../java/lang/Integer';
import WXRecyclerTemplateList from '../../../../../../../com/taobao/weex/ui/component/list/template/WXRecyclerTemplateList';
import JSONArray from '../../../../../../../com/alibaba/fastjson/JSONArray';
import Map from '../../../../../../../java/util/Map';
import Object from '../../../../../../../java/lang/Object';
import Class from '../../../../../../../java/lang/Class';
export default class CellDataManager {
    public static class: Class<CellDataManager>;
    public listData: JSONArray;
    public templateList: WXRecyclerTemplateList;
    public static SUB_COMPONENT_TEMPLATE_ID: string;
    public static VIRTUAL_COMPONENT_ID: string;
    public constructor(param0: WXRecyclerTemplateList);
    public createVirtualComponentData(param0: number, param1: string, param2: Object): void;
    public setListData(param0: JSONArray): void;
    public insertData(param0: number, param1: Object): boolean;
    public updateVirtualComponentData(param0: string, param1: Object): void;
    public getRenderState(param0: number): CellRenderState;
    public removeData(param0: Integer): void;
    public insertRange(param0: number, param1: JSONArray): boolean;
    public updateData(param0: Object, param1: number): boolean;
    public static createVirtualComponentId(param0: string, param1: string, param2: number): string;
    public static getListRef(param0: string): string;
}
