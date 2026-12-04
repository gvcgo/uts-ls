import Class from '../../../../java/lang/Class';
export default interface IWXConfigAdapter {
    getConfigWhenInit(param0: string, param1: string, param2: string): string;
    checkMode(param0: string): boolean;
    getConfig(param0: string, param1: string, param2: string): string;
}
