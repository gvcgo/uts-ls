import Class from '../../../../../../java/lang/Class';
export default interface EventListener {
    onOpen(): void;
    onMessage(param0: string): void;
    onClose(param0: number, param1: string, param2: boolean): void;
    onError(param0: string): void;
}
