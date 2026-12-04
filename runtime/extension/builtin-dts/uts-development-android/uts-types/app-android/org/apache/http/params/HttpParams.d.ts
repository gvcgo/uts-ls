import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default interface HttpParams {
    copy(): HttpParams;
    setDoubleParameter(param0: string, param1: number): HttpParams;
    removeParameter(param0: string): boolean;
    getIntParameter(param0: string, param1: number): number;
    setBooleanParameter(param0: string, param1: boolean): HttpParams;
    isParameterTrue(param0: string): boolean;
    getBooleanParameter(param0: string, param1: boolean): boolean;
    getLongParameter(param0: string, param1: number): number;
    setIntParameter(param0: string, param1: number): HttpParams;
    getDoubleParameter(param0: string, param1: number): number;
    setParameter(param0: string, param1: Object): HttpParams;
    setLongParameter(param0: string, param1: number): HttpParams;
    getParameter(param0: string): Object;
    isParameterFalse(param0: string): boolean;
}
