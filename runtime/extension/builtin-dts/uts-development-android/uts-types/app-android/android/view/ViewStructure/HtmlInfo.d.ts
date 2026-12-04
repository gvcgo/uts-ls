import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
import Builder from '../../../android/view/ViewStructure/HtmlInfo/Builder';
export default class HtmlInfo {
    public static class: Class<HtmlInfo>;
    static Builder: typeof Builder;
    public constructor();
    public getAttributes(): List<any>;
    public getTag(): string;
}
