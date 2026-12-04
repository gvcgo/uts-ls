import FilterListener from '../../android/widget/Filter/FilterListener';
import CharSequence from '../../java/lang/CharSequence';
import FilterResults from '../../android/widget/Filter/FilterResults';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Filter {
    public static class: Class<Filter>;
    static FilterResults: typeof FilterResults;
    static FilterListener: typeof FilterListener;
    public constructor();
    public filter(param0: CharSequence): void;
    public convertResultToString(param0: Object): CharSequence;
    protected performFiltering(param0: CharSequence): FilterResults;
    public filter(param0: CharSequence, param1: FilterListener): void;
    protected publishResults(param0: CharSequence, param1: FilterResults): void;
}
