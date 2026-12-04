import TemplateViewHolder from '../../../../../../com/taobao/weex/ui/component/list/template/TemplateViewHolder';
import WXCell from '../../../../../../com/taobao/weex/ui/component/list/WXCell';
import Class from '../../../../../../java/lang/Class';
import WXComponent from '../../../../../../com/taobao/weex/ui/component/WXComponent';
export default class Layouts {
    public static class: Class<Layouts>;
    public constructor();
    public static doLayoutOnly(param0: WXComponent<any>, param1: TemplateViewHolder): void;
    public static doLayoutAsync(param0: TemplateViewHolder, param1: boolean): void;
    public static setLayout(param0: WXComponent<any>, param1: boolean): void;
    public static doLayoutSync(param0: WXCell, param1: number, param2: number): void;
}
