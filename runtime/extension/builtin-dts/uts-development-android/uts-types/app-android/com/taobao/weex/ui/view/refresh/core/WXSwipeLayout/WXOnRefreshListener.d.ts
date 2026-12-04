import Class from '../../../../../../../../java/lang/Class';
export default interface WXOnRefreshListener {
    onPullingDown(param0: number, param1: number, param2: number): void;
    onRefresh(): void;
}
