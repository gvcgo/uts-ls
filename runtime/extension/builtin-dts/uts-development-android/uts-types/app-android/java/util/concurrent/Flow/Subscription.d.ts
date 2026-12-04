import Class from '../../../../java/lang/Class';
export default interface Subscription {
    request(param0: number): void;
    cancel(): void;
}
