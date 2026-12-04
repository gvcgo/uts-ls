import List from '../../../../java/util/List';
import FunctionParser from '../../../../com/taobao/weex/utils/FunctionParser';
import Class from '../../../../java/lang/Class';
import FlatMapper from '../../../../com/taobao/weex/utils/SingleFunctionParser/FlatMapper';
import NonUniformMapper from '../../../../com/taobao/weex/utils/SingleFunctionParser/NonUniformMapper';
export default class SingleFunctionParser<V> extends FunctionParser {
    public static class: Class<SingleFunctionParser<any>>;
    static FlatMapper: typeof FlatMapper;
    static NonUniformMapper: typeof NonUniformMapper;
    public constructor(param0: string, param1: NonUniformMapper<any>);
    public constructor(param0: string, param1: FlatMapper<any>);
    public parse(param0: string): List<any>;
}
