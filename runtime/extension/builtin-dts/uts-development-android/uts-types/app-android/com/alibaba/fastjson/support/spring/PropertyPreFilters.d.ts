import MySimplePropertyPreFilter from '../../../../../com/alibaba/fastjson/support/spring/PropertyPreFilters/MySimplePropertyPreFilter';
import List from '../../../../../java/util/List';
import Class from '../../../../../java/lang/Class';
export default class PropertyPreFilters {
    public static class: Class<PropertyPreFilters>;
    public constructor();
    public setFilters(param0: List<any>): void;
    public addFilter(param0: string[]): MySimplePropertyPreFilter;
    public toFilters(): MySimplePropertyPreFilter[];
    public addFilter(param0: Class<any>, param1: string[]): MySimplePropertyPreFilter;
    public getFilters(): List<any>;
    public addFilter(): MySimplePropertyPreFilter;
}
