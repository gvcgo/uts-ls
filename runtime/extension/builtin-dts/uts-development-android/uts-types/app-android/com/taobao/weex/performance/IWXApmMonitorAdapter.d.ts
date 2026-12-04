import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default interface IWXApmMonitorAdapter {
    onStage(param0: string, param1: number): void;
    onAppear(): void;
    onEnd(): void;
    onEvent(param0: string, param1: Object): void;
    parseReportUrl(param0: string): string;
    setSubProcedureStats(param0: string, param1: string, param2: number): void;
    addStats(param0: string, param1: number): void;
    setSubProcedureProperties(param0: string, param1: string, param2: Object): void;
    onStart(param0: string): void;
    onSubProcedureStage(param0: string, param1: string): void;
    onSubProcedureEvent(param0: string, param1: string): void;
    onDisappear(): void;
    addProperty(param0: string, param1: Object): void;
}
