import SparseArray from '../../../../android/util/SparseArray';
import Class from '../../../../java/lang/Class';
import ResultCallback from '../../../../com/taobao/weex/bridge/ResultCallback';
export default class ResultCallbackManager {
    public static class: Class<ResultCallbackManager>;
    public constructor();
    public static generateCallbackId(param0: ResultCallback<any>): number;
    public static removeCallbackById(param0: number): ResultCallback<any>;
}
