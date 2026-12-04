import MethodLocator from '../../../../../com/alibaba/fastjson/support/hsf/MethodLocator';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import SymbolTable from '../../../../../com/alibaba/fastjson/parser/SymbolTable';
export default class HSFJSONUtils {
    public static class: Class<HSFJSONUtils>;
    public static fieldName_argsObjs: string[];
    public static fieldName_type: string[];
    public static fieldName_argsTypes: string[];
    public static typeSymbolTable: SymbolTable;
    public constructor();
    public static parseInvocationArguments(param0: string, param1: MethodLocator): Object[];
}
