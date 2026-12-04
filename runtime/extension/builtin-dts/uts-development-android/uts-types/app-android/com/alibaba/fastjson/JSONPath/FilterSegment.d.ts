import Segment from '../../../../com/alibaba/fastjson/JSONPath/Segment';
import Context from '../../../../com/alibaba/fastjson/JSONPath/Context';
import Object from '../../../../java/lang/Object';
import DefaultJSONParser from '../../../../com/alibaba/fastjson/parser/DefaultJSONParser';
import Class from '../../../../java/lang/Class';
import Filter from '../../../../com/alibaba/fastjson/JSONPath/Filter';
import JSONPath from '../../../../com/alibaba/fastjson/JSONPath';
export default class FilterSegment implements Segment {
    public static class: Class<FilterSegment>;
    public constructor(param0: Filter);
    public remove(param0: JSONPath, param1: Object, param2: Object): boolean;
    public eval(param0: JSONPath, param1: Object, param2: Object): Object;
    public extract(param0: JSONPath, param1: DefaultJSONParser, param2: Context): void;
}
