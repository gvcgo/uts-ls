import List from '../../../../../../../java/util/List';
import Class from '../../../../../../../java/lang/Class';
import WXComponent from '../../../../../../../com/taobao/weex/ui/component/WXComponent';
export default class Selector {
    public static class: Class<Selector>;
    public constructor();
    public static queryElementAll(param0: WXComponent<any>, param1: string, param2: List<any>): void;
    public static closest(param0: WXComponent<any>, param1: string, param2: List<any>): void;
}
