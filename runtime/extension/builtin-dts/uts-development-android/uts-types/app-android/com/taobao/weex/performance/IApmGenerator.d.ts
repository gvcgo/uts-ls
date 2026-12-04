import IWXApmMonitorAdapter from '../../../../com/taobao/weex/performance/IWXApmMonitorAdapter';
import Class from '../../../../java/lang/Class';
export default interface IApmGenerator {
    generateApmInstance(param0: string): IWXApmMonitorAdapter;
}
