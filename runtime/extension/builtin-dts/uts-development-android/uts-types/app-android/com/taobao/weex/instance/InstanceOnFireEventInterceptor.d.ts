import List from '../../../../java/util/List';
import Map from '../../../../java/util/Map';
import Class from '../../../../java/lang/Class';
export default class InstanceOnFireEventInterceptor {
    public static class: Class<InstanceOnFireEventInterceptor>;
    public constructor();
    public getListenEvents(): List<any>;
    public addInterceptEvent(param0: string): void;
    public onFireEvent(param0: string, param1: string, param2: string, param3: Map<any, any>, param4: Map<any, any>): void;
    public onInterceptFireEvent(param0: string, param1: string, param2: string, param3: Map<any, any>, param4: Map<any, any>): void;
}
